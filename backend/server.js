//Getting the .env variables
require('dotenv').config();

const app = require("./src/app");
const connectDB = require("./src/config/db");

//Connecting DB
connectDB();

//Starting live server
app.listen(process.env.PORT,()=>{
    console.log("Server is running Live on port " + process.env.PORT + ".....")
})


