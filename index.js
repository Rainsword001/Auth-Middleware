import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './src/config/db.js';
import authRouter from './src/routes/auth.route.js';
import userRouter from './src/routes/user.route.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;



//middleware function
app.use(express.json());




//Routes

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);



//start the server
app.listen(PORT, async() => {
    await connectDB();
    console.log(`Server is running on port ${PORT}`);
});