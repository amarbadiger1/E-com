import express, { response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import dns from "dns";
import connectDB from "./config/dbConnect.js";
import authRoutes from "./routes/authRoutes.js"
dns.setServers(["0.0.0.0", "1.1.1.1"]);
dns.setDefaultResultOrder("ipv4first");


dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);




app.get("/", (req, res) => {
    res.send({
        message: "Hello how are you",
    });
});


const port = process.env.PORT;
app.listen(port, () => {
    console.log("Server is running at 3000");
});