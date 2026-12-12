import {Router} from "express"
import { createCategory, deleteCategory, getAllCategories, getCategory, updateCategory } from "../../controllers/admin/category.controller.js"
import { verifyJWT } from "../../middlewares/jwt.middleware.js"

const router = Router()

router.route("/create").post(verifyJWT,createCategory)
router.route("/update/:id").put(verifyJWT,updateCategory)
router.route("/all").get(verifyJWT,getAllCategories)
router.route("/:id").delete(verifyJWT,deleteCategory)
router.route("/:id").get(verifyJWT,getCategory)

export default router