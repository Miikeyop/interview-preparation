require("dotenv").config()
const app=require("./src/app")

const connectDB=require("./src/db/db");

const PORT = process.env.PORT || 3000;

async function startServer() {
    await connectDB();

    app.listen(PORT,()=>{
        console.log(`server is running in port ${PORT}`);
        
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
})
