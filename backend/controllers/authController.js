import userModel from "../models/user.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import sendEmail from "../utils/sendEmail.js";

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    })
}



export const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "User Already Exists"
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = userModel.create({
            name,
            email,
            password: hashedPassword
        })

        if (newUser) {

            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const message = `
            welcome to myShop ${name} Thank you for registering with us 
            the OTP is ${otp}
            `
            await sendEmail(email, "Welcome to myShop Your OTP for Registeration", message)

            res.status(201).json({
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
                token: generateToken(newUser._id),
                message: "User Verified Successfully"
            })

        } else {
            res.status(400).json({
                message: "Invaild user Data"
            })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }

}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email })

        if (!user) {
            res.status(400).json({
                message: "User not Found"
            })
        }

        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
                message: "Logged in Successfully"
            })
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
}


export const getUsers = async (req, res) => {
    try {
        const users = await userModel.find({}).select("-password");
        res.status(200).json(users);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
}