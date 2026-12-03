import bcrypt from "bcryptjs";
import { RequestHandler } from "express";
import { authService } from "./auth.service";




const register : RequestHandler  = async(req, res, next)=>{
    try {

        const result = await authService.InsertUserInDB(req.body)
        // console.log(result)
        res.send({
            success: true,
            message: "User Registered Sucessfully",
            data: result,
        })
        
    } catch (error:any) {
        res.status(500).json({
            success: false,
            message: error ?. message,
            error:error,
        })
        
    }
};

export const authController ={
    register,
}