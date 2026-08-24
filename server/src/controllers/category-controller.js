import { pool } from "../../db/pool.js";

export const getAllcategories = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM categories ORDER BY name ASC`);
        res.json({ success: true, total: result.rows.length, categories: result.rows })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}
export const createCategory = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name || name.trim() === "") {
            return res.status(400).json({ success: false, message: "Category Name is required" })
        }
        const existingcategory = await pool.query(`SELECT * FROM categories WHERE LOWER(name)=LOWER($1)`, [name.trim()]);
        if (existingcategory.rows.length > 0) {
            return res.status(409).json({ success: false, message: "Category Already Exists!" })
        }
        const result = await pool.query(`INSERT INTO categories(name) VALUES($1) RETURNING *`, [name.trim()])
        res.status(201).json({ success: true, message: "Category created successfully.", categories: result.rows[0] })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        if (!name || name.trim() === "") {
           return res.status(400).json({ success: false, message: "Category Name is required" })
        }
        const category = await pool.query(`SELECT * FROM categories WHERE id=$1`, [id])
        if (category.rows.length === 0) {
           return res.status(404).json({ success: false, message: "Category Not Found" })
        }
        const updatedCategory = await pool.query(`UPDATE categories SET name=$1 WHERE id=$2 RETURNING *`, [name.trim(), id]);
        res.json({ success: true, message: "Category updated successfully.", categories: updatedCategory.rows[0] })

    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await pool.query(`SELECT * FROM categories WHERE id=$1`, [id])
        if (category.rows.length === 0) {
          return  res.status(404).json({ success: false, message: "Category Not Found" })
        }
        await pool.query(`DELETE FROM categories WHERE id=$1`,[id]);
        res.json({success:true,message:"Category deleted successfully."})
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}