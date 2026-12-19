import dotenv from "dotenv"

dotenv.config()

const env = {
    PORT: process.env.PORT,
    DATABASE_URL: process.env.DATABASE_URL,
    ACCESS_TOKEN: process.env.ACCESS_TOKEN,
    REFRESH_TOKEN: process.env.REFRESH_TOKEN
}

export default env



