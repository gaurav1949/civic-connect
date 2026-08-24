import express from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { pool } from "../../db/pool.js"
import { requireAuth } from "../middleware/auth.js"
const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { full_name, email, password } = req.body;
        if (!full_name || !email || !password) {
            return res.status(400).json({ success: false, message: "All Fields are required!" });
        }
        if (full_name.trim().length < 3) {
            return res.status(400).json({ success: false, message: "Full name must contain atleast 3 characters" });
        }
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: "Password must cobtain atleast 6 characters" });
        }
        const existingUser = await pool.query(`SELECT id FROM users WHERE email=$1`, [email])
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ success: false, message: "Email Already exits" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(`INSERT INTO users(full_name,email,password) VALUES($1,$2,$3) RETURNING id,full_name,email,role,avatar_url`, [full_name.trim(), email.toLowerCase(), hashedPassword])
        const user = result.rows[0];
        const token = jwt.sign({
            id: user.id,
            email: user.email,
            role: user.role,
        }, process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            });
        res.status(201).json({ success: true, message: "Registeration Successfull!" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All Fields are required!" });
        }
        const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }
        const user = result.rows[0]
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }
        const token = jwt.sign({
            id: user.id,
            email: user.email,
            role: user.role,
        }, process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            });

        res.json({
            success: true,
            message: "Login Successfully",
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role,
                avatar_url: user.avatar_url
            }
        })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }

})

router.get('/me',requireAuth,async(req,res)=>{
    try{
        const result=await pool.query(`SELECT id,full_name,email,role,avatar_url,created_at FROM users WHERE id=$1`,[req.user.id]);
        if(result.rows.length===0){
            return res.status(404).json({success:false,message:"User not found!"});
        }
        res.json({success:true,user:result.rows[0]});
    }
    catch(error){
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
})

router.post('/logout',(req,res)=>{
     res.json({success:true,message:"Logout Successfully!"});
})
export default router;