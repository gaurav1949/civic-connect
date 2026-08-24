import express from "express"
import { requireAuth } from "../middleware/auth.js"
import { addComment,getComments,deleteComment} from "../controllers/comment-controller.js"
const router=express.Router();
router.get('/:report_id',getComments);
router.post('/',requireAuth,addComment);
router.delete('/:id',requireAuth,deleteComment);
export default router;