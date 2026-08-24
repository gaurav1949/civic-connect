import express from "express"
import { dashboardStats,getAllUsers,getAllReportsAdmin,updateReportStatus,deleteReportAdmin,deleteUser,changeUserRole } from "../controllers/admin-controller.js"
import { requireAuth } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/auth.js";
const router=express.Router();
router.use(requireAuth,requireAdmin);
router.get('/dashboard',dashboardStats);

router.get('/users',getAllUsers);
router.put('/users/:id/role',changeUserRole);
router.delete('/users/:id',deleteUser)

router.get('/reports',getAllReportsAdmin);
router.put('/reports/:id/status',updateReportStatus);
router.delete('/reports/:id',deleteReportAdmin);
export default router