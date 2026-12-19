import prisma from "../lib/prisma.js";

export const connectDB = async () => {
    try {
        await prisma.$connect()
        console.log("Database connected Successfully")
    } catch (error) {
        console.error("Database connetion error:", error)
    }
}

