import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT;

const startServer = async () => {
    try{
        await connectDB();
        
        app.listen(PORT, () => {
            console.log(`Listening at the port : ${PORT}`)
        })
    }


    catch(err){
        console.error(err)
    }
}

startServer();