import { config } from "./config.js";
import app from "./app.js";
import { connectDb } from "./db.js";

console.log("Attempting to connect to database")
await connectDb()
app.listen(config.port,()=>{
    console.log("server is running on port",config.port)
})