import jwt from "jsonwebtoken"
import env from "./env.js"


export const generateAccessToken  =  (user) =>{
    return jwt.sign({id:user.id,  username:user.username} , env.ACCESS_TOKEN , {expiresIn:'5m'})
}

export const generateRefreshToken =(user) =>{
    return jwt.sign({id:user.id} , env.REFRESH_TOKEN , {expiresIn:'7d'})
}


