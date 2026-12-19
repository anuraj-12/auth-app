
import {PrismaClient} from "@prisma/client"
import env from "../config/env.js"
import {PrismaPg} from "@prisma/adapter-pg"


const adapter =  new PrismaPg({
    connectionString:env.DATABASE_URL
})

 const prisma  =  new PrismaClient({adapter})


 export default prisma