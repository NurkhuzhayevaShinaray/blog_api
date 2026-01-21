import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import route from './routes/blogRoutes.js';

const app = express();
app.use(express.json()); 
dotenv.config();
app.use(express.static('view'));

const PORT = process.env.PORT || 3000;
const MONGOURL = process.env.MONGODB_URL;

mongoose.connect(MONGOURL).then(() => {
    console.log("Database connected successfully");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch(error => console.log(error));

app.use("/api/blogs", route);