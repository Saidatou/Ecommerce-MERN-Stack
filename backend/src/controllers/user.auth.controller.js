import User from "../models/user.model.js"
import bcrypt from "bcrypt"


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


const register = async (req, res) => {
    try {
       
        const {name, email, password} = req.body;

        // validate request
      
        if([name, email, password].some((field) => field?.trim() === "" )) {
            return res.status(400).json({
                success:false,
                message:"Name, email and password is required.",
                data:{}
            });
        }

        // Check email already exist
        const user = await User.findOne({email})

        if(user){
            return res.status(400).json({
                success: false,
                message: "Email already exist. Please use another",
                data: {}
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        await User.create({
            name,
            email,
            password: hashPassword
        })

        return res.status(200).json({
            success: true,
            message: " You have successfully registered.",
            data: {}
        })
    } catch (error) {
    return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong",
            data: {}
        })
    }
}

export { register, login }