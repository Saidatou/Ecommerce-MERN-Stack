import {Router} from "express"
import { createBrand, deleteBrand, getAllBrands, getBrand, updateBrand } 
        from "../../controllers/admin/brand.controller.js"
import { verifyJWT } from "../../middlewares/jwt.middleware.js"


const router = Router()

router.route("/create").post(verifyJWT,createBrand)
router.route("/update/:id").put(verifyJWT,updateBrand)
router.route("/all").get(verifyJWT,getAllBrands)
router.route("/:id").delete(verifyJWT,deleteBrand)
router.route("/:id").get(verifyJWT,getBrand)

export default router