import {Router} from "express"
import { createSubCategory, deleteSubCategory, getAllSubCategories, getSubCategory, updateSubCategory } from "../../controllers/admin/subCategory.controller.js"
import { verifyJWT } from "../../middlewares/jwt.middleware.js"


const router = Router()

router.route("/create").post(verifyJWT,createSubCategory)
router.route("/update/:id").put(verifyJWT,updateSubCategory)
router.route("/all").get(verifyJWT,getAllSubCategories)
router.route("/:id").delete(verifyJWT,deleteSubCategory)
router.route("/:id").get(verifyJWT,getSubCategory)

export default router