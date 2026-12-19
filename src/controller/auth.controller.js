import bcrypt from "bcryptjs"
import prisma from "../lib/prisma.js"
import { generateAccessToken, generateRefreshToken } from "../config/generate-token.js"

export const userRegister = async( req , res) =>{
    try {

        const {username,email, password} = req.body
        const userExist =  await prisma.user.findUnique({where:{email:email}})

        if(userExist){
            return res.status(401).json({message:"User Already Exist."})
        }

        const hashPassword =  await bcrypt.hash(password , 12)

        const user =  await prisma.user.create({
            data:{
                username,
                email,
                password:hashPassword
            }
        })

        const accessToken =  generateAccessToken(user)
        const refreshToken =  generateRefreshToken(user)


        res.cookie("token" ,refreshToken , {
            httpOnly:true,
            secure:false,
            sameSite:'strict',
            maxAge:7*60*60*1000
        })


     res.status(200).json({message:"Register Successfully", accessToken})

    } catch (error) {
        console.error("Error", error)
        return res.status(500).json({message:"Internal Server Error: " , error})
    }
}



export const userLogin =  async (req, res) =>{
    try {
         
        const {email , password} =  req.body
        const userExist  =  await prisma.user.findUnique({ where:{email:email}})

        if(!userExist){
            return res.status(401).json({message:"Email and password not found"})
        }

        const isMatch = await bcrypt.compare(password , userExist.password)

        if(!isMatch){
            return res.status(401).json({message:"Email and password not found"})
        }

        const accessToken =  generateAccessToken(userExist)
        const refreshToken  =  generateRefreshToken(userExist)


          res.cookie("token" ,refreshToken , {
            httpOnly:true,
            secure:false,
            sameSite:'strict',
            maxAge:7*60*60*1000
        })

        res.status(200).json({message:"Login Sucessfully" ,accessToken })

    } catch (error) {
      console.error("Error", error)
        return res.status(500).json({message:"Internal Server Error: " , error})  
    }
}



export const userLogout = (req,res) =>{
    try {
        res.clearCookie("token" , {
            httpOnly:true,
            secure:false,
            sameSite:'strict'
        })

        return res.status(200).json({message:"Logout Successfully"})

    } catch (error) {
        console.error("Error", error)
        return res.status(500).json({message:"Internal Server Error: " , error})
    }
}


