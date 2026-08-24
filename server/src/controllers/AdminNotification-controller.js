import { pool } from "../../db/pool.js";
export const getNotifications = async(req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM admin_notifications  ORDER BY created_at DESC`);
        res.json({ success: true, total: result.rows.length, notifications: result.rows })
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const markAllRead=async(req,res)=>{
    try{
        const result=await pool.query(`UPDATE admin_notifications SET is_read=true  RETURNING *`);
        if(result.rows.length===0){
            res.status(404).json({success:false,message:"Notification not found!"});
        }
        res.json({success:true,message:"Marked as Read",notifications:result.rows});
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const deleteNotification=async(req,res)=>{
    try{
       const{id}=req.params;
       const result=await pool.query(`DELETE FROM admin_notifications WHERE id=$1 AND user_id=$2 RETURNING *`,[id,req.user.id]);
       if(result.rows.length===0){
            res.status(404).json({success:false,message:"Notification not found!"});
       }
       res.json({success:true,message:"Notification Deleted successfully"});
    }
    catch(error){
       console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}