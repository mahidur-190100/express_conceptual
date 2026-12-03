import bcrypt from "bcryptjs";
import { RequestHandler } from "express";
import { passwordHelper } from "../../utils/passwordHelpers";
import { pool } from "../../config/db";
import { authService } from "./auth.service";




const register : RequestHandler  = async(req, res, next)=>{
    try {
        const{name, email, password, role} = req.body;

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