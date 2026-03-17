const express = require("express");
const app = express();
const port = 5000;
const tasksRoutes = require("./routes/tasksRouters");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const cors = require("cors");

app.use(cors({ origin: "http://localhost:5173" }));

dotenv.config();

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/tasks", tasksRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
