import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database";
import userRoutes from "./routes/userRoutes";
import postRoutes from "./routes/postRoutes";
import commentRoutes from "./routes/commentRoutes";
import likeRoutes from "./routes/likeRoutes";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/", commentRoutes);
app.use("/", likeRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
