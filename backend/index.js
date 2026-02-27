import express from 'express';
import cors from 'cors';
import { connectDb } from './db/connect.js';
import { registerUser } from './controllers/registerUser.js';
import { LoginUser } from './controllers/loginUser.js';
import { createPost } from './controllers/createPost.js';
import { verify } from './middleware/verify.js';
import { fetchPost } from './controllers/fetchPost.js';
import { Logout } from './controllers/logout.js';
import { deleteUserPost } from './controllers/deletePost.js';
import { uploadMiddle } from './middleware/multer.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const url = process.env.MONGODB_URL;

const corsOptions = {
    origin: process.env.CORS_ORIGIN,  
    credentials: true,                
    optionsSuccessStatus: 200,        
    allowedHeaders: ['Content-Type', 'Authorization'] 
};


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


app.use('/uploads', express.static(join(__dirname, 'uploads')));
app.use(express.json());
app.use(cors(corsOptions))

// Serve uploaded files
app.use('/uploads', express.static('uploads'))


//Register
app.post("/register",registerUser);

//Login
app.post("/login",LoginUser)

//create post 
app.post("/createPost",verify,uploadMiddle,createPost)

//fetch the posts for the user
app.get("/posts",fetchPost)

//delete the posts for the user
app.delete("/deletePost",verify,deleteUserPost)

//logouts 
app.post("/logout",verify,Logout)

connectDb(url).then(()=>{
    console.log("Database connected")
}).catch((err)=>{
    console.error(err)
})

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server is started in ${PORT}`);
})

