import express from "express";
import cors from "cors";
import signupRoutes from "./signupRoutes.js";
import { createTableIfNotExists } from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", signupRoutes);

const PORT = process.env.PORT || 5000;

createTableIfNotExists()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start API", error);
  });