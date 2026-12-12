import express from "express"
import cors from "cors"

const app = express()

app.use(cors({origin: "http://localhost:5173", credentials:true}))
app.use(express.json({limit: '20kb'}))
app.use(express.urlencoded({limit: '20kb'}))
app.use(express.static("public"))

// Import Router

import userAuthRouter from "./routes/auth.route.js"
import adminAuthRouter from "./routes/admin/admin.auth.route.js"
import categoryRouter from "./routes/admin/category.route.js"
import subCategoryRouter from "./routes/admin/subCategory.route.js"
import brandRouter from "./routes/admin/brand.route.js"
import productRouter from "./routes/admin/product.route.js"
import homeRouter from "./routes/home.route.js"

app.use("/api/v1/auth", userAuthRouter)
app.use("/api/v1/admin/auth", adminAuthRouter)
app.use("/api/v1/admin/categories", categoryRouter)
app.use("/api/v1/admin/sub-categories", subCategoryRouter)
app.use("/api/v1/admin/brands", brandRouter)
app.use("/api/v1/admin/products", productRouter)
app.use("/api/v1/home", homeRouter)

export {app}