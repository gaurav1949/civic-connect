import { pool } from "../../db/pool.js";

export const reportByCategory=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT categories.name AS category,COUNT(*) AS total FROM reports JOIN categories ON categories.id=reports.category_id GROUP BY categories.name ORDER BY total DESC`);
        res.json({success:true,data:result.rows});
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}

export const reportByStatus=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT status,COUNT(*) AS total FROM reports  GROUP BY status ORDER BY status`);
        res.json({success:true,data:result.rows});
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}

export const reportByPriority=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT priority,COUNT(*) AS total FROM reports  GROUP BY priority ORDER BY priority`);
        res.json({success:true,data:result.rows});
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}

export const monthlyReports=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT TO_CHAR(created_at,'Mon') AS month,COUNT(*) AS total FROM reports GROUP BY DATE_TRUNC('month',created_at),TO_CHAR(created_at,'Mon') ORDER BY DATE_TRUNC('month',created_at) `)
        res.json({success:true,data:result.rows});
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}

export const ReportsByArea=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT address,COUNT(*) AS total FROM reports GROUP BY address ORDER BY total DESC LIMIT 10`)
        res.json({success:true,data:result.rows});
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}