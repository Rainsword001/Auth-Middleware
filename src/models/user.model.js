import mongoose from "mongoose";



export const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'manager', 'user'], default: 'user' }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;