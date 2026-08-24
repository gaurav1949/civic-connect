import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { getNotifications,markAsRead,deleteNotification,markAllRead } from "../controllers/notification-controller.js";
const router=express.Router();
router.use(requireAuth);

router.get('/',getNotifications);
router.put('/:id/read',markAsRead);
router.delete('/:id',deleteNotification);
router.put('/readAll',markAllRead);
export default router;