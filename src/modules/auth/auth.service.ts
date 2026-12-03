import { pool } from "../../config/db";
import { passwordHelper } from "../../utils/passwordHelpers";
import { IUser } from "./auth.interface";

const InsertUserInDB = async(payload: IUser)=>{
    const{name,email,password,role}= payload;
    const hashPassword = passwordHelper.hashPassword(password)

        const result = await pool.query(
            `
            INSERT INTO users (name,email,password,role) VALUES ($1,$2,$3,$4) RETURNING id,name,email,role
            `,
            [name,email,password,role]
        );

        return result.rows[0]
}

export const authService = {
    InsertUserInDB,
}