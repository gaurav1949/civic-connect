import express from "express"
import { addupvote,removeUpvote,getUpvotes } from "../controllers/upvote-controller.js"
import { requireAuth } from "../middleware/auth.js"
const router=express.Router();
router.get('/:report_id',getUpvotes)
router.put('/:report_id',requireAuth,removeUpvote)
router.post('/:report_id',requireAuth,addupvote)
export default router;