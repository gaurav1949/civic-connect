import express from "express";
import { requireAuth,requireAdmin } from "../middleware/auth.js";
import { getNotifications,markAllRead,deleteNotification } from "../controllers/AdminNotification-controller.js";
const router=express.Router();
router.use(requireAuth,requireAdmin);

router.get('/',getNotifications);
router.delete('/:id',deleteNotification);
router.put('/readAll',markAllRead);
export default router;