import jwt from "jsonwebtoken"
import User from './../models/user.model.js';


const verifyJWT = async (req, res, next) => {
    try {

        // fetch token from header
         const token = req.header("Authorization")?.replace("Bearer ", "")

        if(!token){
            return res.status(401).json({
                success: false,
                message: "Unauthorized access",
                data:{}
            })
        }

        const decodedToken = await jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
        const user = await User.findById(decodedToken?._id).select("-password")

        // CHECK IF USER IS EMPTY

         if(!user){
            return res.status(401).json({
                status:false,
                message: "Unauthorized access",
                data: {}
            })
        }

        req.user = user
        return next()

        
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message,
            data:{}
        })
    }
}

export {verifyJWT}