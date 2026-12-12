import bcrypt from "bcrypt"
import User from "../../models/user.model.js";


const login = async (req, res) => {
    try {
        const {email, password} = req.body

         // validate request
      
        if([email, password].some((field) => field?.trim() === "" )) {
            return res.status(400).json({
                success:false,
                message:"Email or password is required.",
                data:{}
            });
        }

         // Check email already exist
        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({
                success: false,
                message: "Invalid credentials",
                data: {}
            })
        }

        // Check email already exist
        if(user.role !== "admin"){
             return res.status(400).json({
                success: false,
                message: "Access denied",
                data: {}
            })
        }

        const passwordMatched = await user.isPasswordMatched(password)

        if(!passwordMatched){
             return res.status(400).json({
                success: false,
                message: "Invalid credentials",
                data: {}
            })
        }

         return res.status(200).json({
            success: true,
            message: "You have logged in successfully",
            data: {
                token: await user.generateAccessToken()
            }
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong",
            data: {}
        })
    }
}



export { login }