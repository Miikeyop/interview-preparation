const express = require("express");
const cors = require("cors");
const cookieparser = require("cookie-parser");

const authrouter = require("./routes/auth.route");

const interviewroute=require("./routes/interview.route")





const app = express();




app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieparser());

// Enable JSON body parsing before routes
app.use(express.json());

app.use("/api/auth", authrouter);

app.use("/api/interview",interviewroute)

module.exports = app; 