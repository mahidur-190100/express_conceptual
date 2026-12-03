import type {Request,Response} from "express";
import { authService } from "./login.service";

const loginUser = async(req: Request, res: Response)=>{
    try {
        const result = await authService.loginUserDB(req.body)
        res.status(200).json({
            message: "login succesfully",
            data: result
        })
  } catch (error: any) {                    // ✅ error টাইপ
    res.status(401).json({                  // ✅ response পাঠাও
      success: false,
      message: error?.message ?? "Login failed",
    });
  }
}

export const loginController ={
    loginUser,
}