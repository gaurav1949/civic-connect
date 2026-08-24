import express from "express";
import { createReport,getAllReports,getReportsById,getMyReports,DeleteReports, updateReports,UpdateStatus } from "../controllers/report-controller.js";
import { requireAuth } from "../middleware/auth.js";
const router=express.Router();

router.get('/',getAllReports);
router.get('/me',requireAuth,getMyReports);
router.get('/:id',getReportsById);
router.post('/',requireAuth,createReport);
router.put('/:id',requireAuth,updateReports)
router.put('/:id/status',requireAuth,UpdateStatus)
router.delete('/:id',requireAuth,DeleteReports);
export default router;