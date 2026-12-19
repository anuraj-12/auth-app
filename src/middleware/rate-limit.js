import { rateLimit } from "express-rate-limit";


export const loginSignUpLimit = rateLimit({

    windowMs: 5 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Too many request try again later."
    }
})


export const apiLimit = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        message: "Too many request try again later."
    }
})