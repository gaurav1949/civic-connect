import { pool } from "../../db/pool.js";
import { askGemini } from "../services/ai-service.js";
export const createReport = async (req, res) => {
    try {
        const { title, description, image_url, latitude, longitude, address } = req.body;
        if (!title || !description || !image_url) {
            return res.status(400).json({ success: false, message: "Please fill all the required fields" });
        }
        
        const Airesult = await askGemini(`Analyze this civic issue report.

Title:
${title}

Description:
${description}

Determine:

1. Category
2. Priority
3. Short summary

Allowed categories:
- Road Damage
- Garbage
- Water Leakage
- Drainage
- Street Light
- Electricity
- Public Property
- Traffic
- Other

Priority:
- Low
- Medium
- High


Return ONLY valid JSON in exactly this format:

{
    "category": "Roads",
    "priority": "High",
    "summary": "A large pothole is affecting traffic near the college gate."
}`);

        const validPriorities = ["Low", "High", "Medium"]

        console.log(Airesult);
        if (!validPriorities.includes(Airesult.priority)) {

            return res.status(400).json({ success: false, message: "Invalid Priority" });
        }

        const categoryResult = await pool.query(`SELECT id,name FROM categories WHERE LOWER(TRIM(name))=LOWER(TRIM($1))`, [Airesult.category])

        if (categoryResult.rows.length === 0) {

            return res.status(400).json({ success: false, message: "Category not found" });
        }
        const category = categoryResult.rows[0];
        const result = await pool.query(`INSERT INTO reports(title, description, image_url, latitude, longitude, address, priority, user_id, category_id,ai_summary) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9,$10) RETURNING * `, [title.trim(), description, image_url, latitude, longitude, address, Airesult.priority, req.user.id, category.id, Airesult.summary]);
        res.status(201).json({ success: true, messsage: "Report Successfully created", reports: result.rows[0], ai: { category: Airesult.category, priority: Airesult.priority, summary: Airesult.summary } })
        
        const report = result.rows[0];
        const userResult = await pool.query(`SELECT full_name FROM users WHERE id = $1`, [report.user_id])
        const user = userResult.rows[0];
        await pool.query(`INSERT INTO admin_notifications(user_id, report_id, full_name, message, title, is_read, created_at) VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING * `, [report.user_id, report.id, user.full_name, `${report.title}`, 'New Report Submitted', false, new Date()])
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const getReportsById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT reports.*, users.full_name, users.avatar_url, categories.name AS category FROM reports JOIN users ON users.id = reports.user_id JOIN categories ON categories.id = reports.category_id WHERE reports.id = $1`, [id]);
        if (result.rows.length === 0) {
            return res.status(400).json({ success: false, message: "Reports not found" });
        }
        res.json({ success: true, reports: result.rows[0] });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const getMyReports = async (req, res) => {
    try {
        const result = await pool.query(`SELECT reports.*, categories.name AS category FROM reports JOIN categories ON categories.id = reports.category_id WHERE reports.user_id = $1 ORDER BY reports.created_at DESC`, [req.user.id]);
        if (result.rows.length === 0) {
            return res.status(400).json({ success: false, message: "Reports not found" });
        }
        res.json({ success: true, total: result.rows.length, reports: result.rows });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const getAllReports = async (req, res) => {

    try {

        let {
            search,
            category,
            status,
            priority,
            page = 1,
            limit = 10
        } = req.query;

        page = Number(page);
        limit = Number(limit);

        const offset = (page - 1) * limit;

        let whereClause = ` WHERE 1 = 1 `;
        const values = [];
        let index = 1;

        if (search) {
            whereClause += `
                AND(
            reports.title ILIKE $${index}
                    OR reports.description ILIKE $${index}
        )
                `;
            values.push(`% ${search} % `);
            index++;
        }

        if (category) {
            whereClause += ` AND reports.category_id = $${index}`;
            values.push(category);
            index++;
        }

        if (status) {
            whereClause += ` AND reports.status = $${index}`;
            values.push(status);
            index++;
        }

        if (priority) {
            whereClause += ` AND reports.priority = $${index}`;
            values.push(priority);
            index++;
        }

        // Total matching reports
        const countQuery = `
            SELECT COUNT(*):: INTEGER AS total
            FROM reports
            ${whereClause}
            `;

        const countResult = await pool.query(countQuery, values);

        const totalReports = countResult.rows[0].total;
        const totalPages = Math.ceil(totalReports / limit);

        // Main query
        const reportQuery = `
            SELECT
                reports.*,
            users.full_name,
            categories.name AS category,
            COUNT(DISTINCT upvotes.id):: INTEGER AS upvote_count
            
            FROM reports
            JOIN users
                ON reports.user_id = users.id
            JOIN categories
                ON reports.category_id = categories.id
            LEFT JOIN upvotes ON upvotes.reports_id = reports.id
            LEFT JOIN comments ON comments.report_id = reports.id    
            ${whereClause}
            GROUP BY
        reports.id,
            users.full_name,
            categories.name
            ORDER BY reports.created_at DESC
            LIMIT $${index}
            OFFSET   $${index + 1}
        `;

        const reportValues = [...values, limit, offset];

        const result = await pool.query(
            reportQuery,
            reportValues
        );

        res.json({
            success: true,
            page,
            limit,
            totalReports,
            totalPages,
            reports: result.rows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });

    }

};

export const updateReports = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, image_url, latitude, longitude, address, priority, category_id, status } = req.body;
        const reportResult = await pool.query(`SELECT * FROM reports WHERE id = $1`, [id]);
        if (reportResult.rows.length === 0) {
            return res.status(400).json({ success: false, message: "Report not found" });
        }
        const report = reportResult.rows[0];
        if (report.user_id !== req.user.id || req.user.role !== "admin") {
            return res.status(400).json({ success: false, message: "You are not authorized to delete this project" });
        }
        const updatedReport = await pool.query(`UPDATE reports SET title = $1, description = $2, image_url = $3, latitude = $4, longitude = $5, address = $6, priority = $7, category_id = $8, status = $9, updated_at = CURRENT TIMESTAMP WHERE id = $10 RETURNING * `, [title, description, image_url, latitude, longitude, address, priority, category_id, status, id])

        res.json({ success: true, message: "Report updated successfully.", reports: updatedReport.rows[0] })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const DeleteReports = async (req, res) => {
    try {
        const { id } = req.params;
        const reportResult = await pool.query(`SELECT * FROM reports WHERE id = $1`, [id]);
        if (reportResult.rows.length === 0) {
            return res.status(400).json({ success: false, message: "Report not found" });
        }
        const report = reportResult.rows[0];
        if (report.user_id !== req.user.id || req.user.role !== "admin") {
            return res.status(400).json({ success: false, message: "You are not authorized to delete this project" });
        }
        await pool.query(`DELETE FROM reports WHERE id = $1`, [id]);
        res.json({
            success: true,
            message: "Report deleted successfully."
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}

export const UpdateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required"
            });
        }
        const result = await pool.query(`UPDATE reports SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING * `, [status, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }
        const report = result.rows[0];
        res.json({ success: true, message: "Report updated successfully.", reports: result.rows[0] })
        await pool.query(`INSERT INTO notifications(user_id, message, is_read, created_at, report_id, title, status) VALUES($1, $2, $3, $4, $5, $6, $7) RETURNING * `, [report.user_id, `Your Report(#${report.id}) is now "${status}"`, false, new Date(), report.id, "Report Status Updated", report.status]);

    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error!" })
    }
}