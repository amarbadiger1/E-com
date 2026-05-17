import jwt from "jsonwebtoken"
import userModel from "../models/user.js"

const protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await userModel.findById(decoded.id).select("-password")
            next();
        }
        if (!token) {
            res.status(401).json({
                message: "Not Authorized token failed"
            })
        }

    } catch (error) {
        console.log("server error ", error);
        res.status(500).json({
            message: "server error"
        })
    }
}

export default protect