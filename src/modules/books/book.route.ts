import { Router } from "express";
import { bookController } from "./book.controller";

const bookRouter = Router()

bookRouter.post("/book",bookController.createBookcontroller);


export default bookRouter;