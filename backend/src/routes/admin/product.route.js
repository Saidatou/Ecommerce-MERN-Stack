import { Router } from "express";
import { 
    createProduct, 
    deleteProduct, 
    deleteProductImage, 
    getProduct, 
    getProducts, 
    updateGallery, 
    updateProduct } from "../../controllers/admin/product.controller.js";
import { verifyJWT } from "../../middlewares/jwt.middleware.js";
import upload from "../../middlewares/multer.middleware.js";

const router = Router()

router.route("/create").post(verifyJWT,upload.array('images'), createProduct)
router.route("/all").get(verifyJWT, upload.array('images'), getProducts)
router.route("/update/:id").put(verifyJWT, upload.array('images'), updateProduct)
router.route("/update-gallery/:id").put(verifyJWT, upload.single('image'), updateGallery)
router.route("/delete-image/:id/:public_id").delete(verifyJWT, deleteProductImage)
router.route("/:id").get(verifyJWT,getProduct)
router.route("/:id").delete(verifyJWT, deleteProduct)

export default router