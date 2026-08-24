import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config();
export const requireAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: 'Access Denied,Invalid Tokens' });
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user=decoded;
        next();
    }
    catch(error){
        return res.status(401).json({success:false,message:'Invalid or expired token'})
    }
}
export const requireAdmin=(req,res,next)=>{
     if(req.user.role!=='admin'){
        return res.status(403).json({success:false,message:'Access denied. Admins only.'})
     }
     next();
}