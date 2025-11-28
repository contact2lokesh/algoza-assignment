import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import logRoutes from "./routes/log.routes.js";
import { LOG_DIR } from "../server/config/path.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
dotenv.config();

app.get("/", (req, res) => {
  res.status(200).json({
    status: "running",
    message: "server is up and running",
  });
});

// API Routes
app.use("/api", logRoutes);

// // Serve raw log files
app.use("/logs", express.static(LOG_DIR));


app.use((req, res) => {
  res.status(404).json({ message: "API endpoint not found" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=> {
    console.log(`server is running on http://localhost:${PORT}`);
});