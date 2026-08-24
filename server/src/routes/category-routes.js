import express from "express"
import { requireAuth } from "../middleware/auth.js"
import { requireAdmin } from "../middleware/auth.js"
import { createCategory,getAllcategories,updateCategory,deleteCategory} from "../controllers/category-controller.js"
const router=express.Router();
router.get('/',getAllcategories);
router.post('/',requireAuth,requireAdmin,createCategory);
router.put('/:id',requireAuth,requireAdmin,updateCategory);
router.delete('/:id',requireAuth,requireAdmin,deleteCategory);
export default router;