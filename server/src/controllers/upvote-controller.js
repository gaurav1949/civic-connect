import { pool } from "../../db/pool.js";
export const addupvote = async (req, res) => {
    try {
        const { report_id } = req.params;
        const report = await pool.query(`SELECT id FROM reports WHERE id=$1`, [report_id])
        if (report.rows.length === 0) {
           return res.status(404).json({ success: false, message: "Report not found" })
        }
        const existingUpvote = await pool.query(`SELECT id FROM upvotes WHERE reports_id=$1 AND user_id=$2`, [report_id, req.user.id]);
        if (existingUpvote.rows.length > 0) {
            return res.status(409).json({ success: false, message: "Upvote already exists" })
        }
        await pool.query(`INSERT INTO upvotes(user_id,reports_id) VALUES($1,$2)`, [req.user.id, report_id])
        const total = await pool.query(`SELECT COUNT(*) AS total FROM upvotes WHERE reports_id=$1`, [report_id]);
        res.status(201).json({ success: true, message: "Upvote added.", totalUpvotes: total.rows[0].total })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const removeUpvote = async (req, res) => {
    try {
        const { report_id } = req.params;
        const result = await pool.query(`DELETE FROM upvotes WHERE user_id=$1 AND reports_id=$2 RETURNING id`, [req.user.id, report_id])
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Upvote not found" })
        }
        const total = await pool.query(`SELECT COUNT(*) AS total FROM upvotes WHERE reports_id=$1`, [report_id]);
        res.json({ success: true, message: "Upvote removed", totalUpvotes: total.rows[0].total });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}
export const getUpvotes=async(req,res)=>{
    try{        
        const{report_id}=req.params;
        const total = await pool.query(`SELECT COUNT(*) AS total FROM upvotes WHERE reports_id=$1`, [report_id]);
        res.json({ success: true, totalUpvotes: total.rows[0].total });
    }
    catch(error){
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

