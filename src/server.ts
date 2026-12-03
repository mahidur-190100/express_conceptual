
import app from "./app";
import config from "./config";
import { initDB} from "./config/db";




const startServer =async()=>{

    try {

        await initDB();
        console.log("User Table raedy")
        console.log("Books Table raedy")


        app.listen(config.port,()=>{
        console.log( `Server is running on : ${config.port}`);
})
        
    } catch (error) {
        console.log("failed to connect port ", error);
        
    }
 
};

startServer();