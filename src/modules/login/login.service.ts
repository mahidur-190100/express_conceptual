import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { userInfo } from "node:os";


const loginUserDB = async(payload: {email: string , password : string})=>{
    const {email, password} = payload

    const user = await pool.query(
        `
        SELECT * FROM users WHERE email = $1
        `,
        [email],
    )
    // console.log(user.rows[0])

    if (user.rowCount === 0){
        throw new Error ("Invalid credentials")
    }

    const matchPassword = await bcrypt.compare(password, user.rows[0].password)

    if (!matchPassword){
        throw new Error ("Invalid credentials")
    }

    const dbUser = user.rows[0]

  // ✅ token বানাও
  const token = jwtHelpers.generateToken({
    id: dbUser.id,
    email: dbUser.email,
    role: dbUser.role,
  });

  const db = {
    id: dbUser.id,
    name: dbUser.name,
    email: dbUser.email,
    role: dbUser.role,
  };

  return { db, token };


}

    


export const authService ={
    loginUserDB,
}