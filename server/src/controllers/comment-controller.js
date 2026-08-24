import { pool } from "../../db/pool.js";

export const addComment = async (req, res) => {
    try {
        const { report_id, comment } = req.body;
        if (!report_id || !comment) {
            return res.status(400).json({ success: false, message: "Report ID and Comment are necessary" });
        }
        const report = await pool.query(`SELECT id FROM reports WHERE id=$1`, [report_id]);
        if (report.rows.length === 0) {
            return res.status(409).json({ success: false, message: "Report not found" });
        }
        const result = await pool.query(`INSERT INTO comments(user_id,report_id,comment) VALUES($1,$2$,3) RETURNING *`, [req.user.id, report_id, comment])
        res.status(201).json({ success: true, message: "Comment Added!", comments: result.rows[0] });
    }
    catch(error){
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const getComments=async(req,res)=>{
    try{
       const{report_id}=req.params;
       const result=await pool.query(`SELECT comment.id,comment.comment,comment.created_at,users.id AS user_id,users.full_name,users.avatar_url FROM comments JOIN users ON user.id=comment.user_id WHERE comment.report_id=$1 ORDER BY comments.created_at ASC`,[report_id])
       res.json({success:true,total:result.rows.length,comments:result.rows});
    }
    catch(error){
       console.log(error);
       res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const deleteComment=async(req,res)=>{
    const{id}=req.params;
    const result=await pool.query(`SELECT * FROM comments WHERE id=$1`,[id]);
    if(result.rows.length===0){
        return res.status(404).json({success:false,message:"Comment not found"});
    }
    const existingComment=result.rows[0];
    if(existingComment.user_id !== req.user.id || req.user.role!=="admin"){
         return res.status(403).json({success:false,message:"You are not authorized to delete the comment"})
    }
    await pool.query(`DELETE FROM comments WHERE id=$1`,[id]);
    res.json({succcess:true,message:"Comment Deleted Successfully"})
}