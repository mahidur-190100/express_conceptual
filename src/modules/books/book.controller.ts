import { RequestHandler } from "express";
import { bookService } from "./book.service";

const createBookcontroller : RequestHandler = async (req,res)=>{

    try {

        const result = await bookService.createBook(req.body)
        // console.log(result)
        res.send({
            success: true,
            message: "Book Registered Sucessfully",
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

export const bookController ={
    createBookcontroller,
}