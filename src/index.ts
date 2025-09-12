import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database";
import userRoutes from "./routes/userRoutes";
import postRoutes from "./routes/postRoutes";
import commentRoutes from "./routes/commentRoutes";
import likeRoutes from "./routes/likeRoutes";


dotenv.config();


connectDB();

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/", commentRoutes);
app.use("/", likeRoutes);

app.listen(port, () => {
  console.log("Server running at ${port}");
});
