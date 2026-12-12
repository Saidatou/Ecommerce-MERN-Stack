import dotenv from "dotenv/config"
import {app} from "./app.js"
import { connectDB } from "./config/db.js"


const PORT = process.env.PORT || 8000

connectDB()
.then(() => {
   app.listen(PORT, () => {
    console.log(`Serve started at port ${PORT}`)
    }) 
})
.catch(() => {
    console.log("MongoDB connection failed");
})