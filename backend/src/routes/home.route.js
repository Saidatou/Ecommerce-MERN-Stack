import { Router } from "express";
import { featuredProducts, getProduct, getProducts, latestProducts } from "../controllers/product.controller.js";
import { getAllCategories, getCategory } from "../controllers/admin/category.controller.js";
import { getAllSubCategories } from "../controllers/admin/subCategory.controller.js";
import { getAllBrands } from "../controllers/admin/brand.controller.js";




const router = Router()

router.route('/featured-products').get(featuredProducts)
router.route('/latest-products').get(latestProducts)
router.route('/get-products').get(getProducts)
router.route('/get-categories').get(getAllCategories)
router.route('/get-sub-categories').get(getAllSubCategories)
router.route('/get-brands').get(getAllBrands)
router.route('/get-category/:id').get(getCategory)
router.route('/get-product/:id').get(getProduct)

export default router