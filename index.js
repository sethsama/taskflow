const connectDB = require("./database");
const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());
app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);
app.use(errorHandler);


const PORT = 3000;


connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(error => {
    console.error("Startup failed:", error);
  });
  