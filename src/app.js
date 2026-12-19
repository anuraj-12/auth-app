
import express from "express"
import  env from  "./config/env.js"
import { authRouter } from "./router/auth.routes.js";
import helmet from "helmet";
import { connectDB } from "./config/db.js";




const app =  express();
const PORT = env.PORT || 3000


await connectDB()

app.use(helmet())
app.use(express.json())
app.use(authRouter)


app.listen( PORT,() =>{
console.log(`Server running on address http://localhost:${PORT}`)
})
