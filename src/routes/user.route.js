import { Router } from "express";
import { verifyToken } from "../middlewares/authmiddleware.js";
import { authorizeRole } from "../middlewares/rolemiddleware.js";


const userRouter = Router();

// Only admin can access this route
userRouter.get('/admin', verifyToken, authorizeRole('admin'), (req, res) => {
    res.status(200).json({ message: "Welcome Admin" });
});

//only admin and manager can access this route
userRouter.get('/manager', verifyToken, authorizeRole('admin', 'manager'), (req, res) => {
    res.status(200).json({ message: "Welcome Manager" });
});

//all authenticated users can access this route
userRouter.get('/user', verifyToken, authorizeRole('admin', 'manager', 'user'), (req, res) => {
    res.status(200).json({ message: "Welcome User" });
});

export default userRouter;