require("dotenv").config();
const express = require("express");
const connectdb = require("./config/db");
const userRoute = require("./routes/UserRoute");

const app = express();
connectdb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", userRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
