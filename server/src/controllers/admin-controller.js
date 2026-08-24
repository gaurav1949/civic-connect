import { pool } from "../../db/pool.js";

export const dashboardStats = async(req, res) => {
    try {
        const totalUsers = await pool.query(`SELECT COUNT(*) AS total FROM users`);
        const totalReports = await pool.query(`SELECT COUNT(*) AS total FROM reports`);
        const resolvedReports = await pool.query(`SELECT COUNT(*) AS total FROM reports WHERE status='Resolved'`);
        const pendingReports = await pool.query(`SELECT COUNT(*) AS total FROM reports WHERE status IN ('Submitted','Under Review','InProgress')`);
        res.json({
            success: true,
            stats: {
                totalUsers: totalUsers.rows[0].total,
                totalReports: totalReports.rows[0].total,
                resolvedReports: resolvedReports.rows[0].total,
                pendingReports: pendingReports.rows[0].total,
            }
        })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const getAllUsers = async(req, res) => {
    try {
        const result = await pool.query(`SELECT id,full_name,email,role,avatar_url,created_at FROM users ORDER BY created_at DESC`);
        res.json({ success: true, total: result.rows.length, users: result.rows });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}
export const getAllReportsAdmin = async(req, res) => {
    try {
        const result = await pool.query(`SELECT reports.*,users.full_name,categories.name AS category FROM reports JOIN users ON users.id=reports.user_id JOIN categories ON categories.id=reports.category_id ORDER BY reports.created_at DESC`);
        res.json({ success: true, total: result.rows.length, reports: result.rows })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const updateReportStatus = async(req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const validStatus = ["Submitted",
            "Under Review",
            "In Progress",
            "Resolved",
            "Rejected"]
        if (!validStatus.includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid Status" });
        }
        const checkReport = await pool.query(`SELECT reports.id,reports.title,reports.user_id FROM reports WHERE id=$1`, [id]);
        if (checkReport.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Report not found" });
        }
        const report=checkReport.rows[0];
        const updatedStatus = await pool.query(`UPDATE reports SET status=$1,updated_at=CURRENT_TIMESTAMP WHERE id=$2 RETURNING *`, [status, id]);
        
        await pool.query(`INSERT INTO notifications(user_id,report_id,title,message) VALUES($1,$2,$3,$4) `,[report.user_id,report.id,"Report Status Updated",`Your report "${report.title}" is now ${status}`])
        

        res.json({ success: true, message: "Report status updated successfully.", reports: updatedStatus.rows[0] });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}
export const deleteReportAdmin = async(req, res) => {
    try {
        const { id } = req.params;
        const checkReport = await pool.query(`SELECT id FROM reports WHERE id=$1`, [id]);
        if (checkReport.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Report not found" });
        }
        await pool.query(`DELETE FROM reports WHERE id=$1`, [id]);
        res.json({ success: true, message: "Report Deleted Successfully" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const deleteUser=async(req,res)=>{
    try{
       const{id}=req.params;
       const checkUser = await pool.query(`SELECT id FROM reports WHERE id=$1`, [id]);
       if(checkUser.rows.length === 0) {
           return res.status(404).json({ success: false, message: "User not found" });
       }
       if(checkUser.rows[0].role==="admin"){
            return res.status(403).json({ success: false, message: "Admin users cannot be deleted" });
       }
       await pool.query(`DELETE FROM users WHERE id=$1`,[id]);
       res.json({ success: true, message: "User Deleted Successfully" });
    }
    catch(error){
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const changeUserRole=async(req,res)=>{
    try{
       const{id}=req.params;
       const{role}=req.body;
       const validRoles=["citizen","admin"];
       if(!validRoles.includes(role)){
          return res.status(400).json({success:true,message:"Invalid Role"})
       }
       const checkUser = await pool.query(`SELECT id FROM reports WHERE id=$1`, [id]);
       if(checkUser.rows.length === 0) {
            return res.status(404).json({ success: false, message: "User not found" });
       }
       const updatedRole=await pool.query(`UPDATE users SET role=$1 WHERE id=$2 RETURNING id,full_name,email,role`,[role,id]);
       res.json({ success: true, message: "User Role updated successfully.", reports: updatedRole.rows[0] });
    
    }
    catch(error){
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}
