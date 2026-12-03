import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passwordHelper } from '../../utils/passwordHelpers';
import { IUser } from "./auth.interface";

const InsertUserInDB = async(payload: IUser)=>{
    const{name,email,password,role}= payload;
    const hashPassword = await passwordHelper.hashPassword(password)

        const result = await pool.query(
            `
            INSERT INTO users (name,email,password,role) VALUES ($1,$2,$3,$4) RETURNING *
            `,
            [name,email,hashPassword,role]
        );

        delete result.rows[0].password 

        return result
}


// const login = async (email: string, password: string)=>{
//     const isUserExist = 

//     const user = isUserExist.rows[0]

//     if(!user || !passwordHelper.compareHash(password, user.password)){
//         const error = new Error ("Invalid Email or password ");
//         throw error;
//     }

//     const token = jwtHelpers.generateTOken({id: user.id, email :user.email, role: user.role })
//     return {user, token}
// }

export const authService = {
    InsertUserInDB,
}