import express from 'express';
const app = express();
import dotenv from 'dotenv';

dotenv.config({path:'./src/config/config.env'});

const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`Server listening on port ${PORT}`)
});  