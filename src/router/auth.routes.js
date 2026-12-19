import { Router } from "express";
import {userRegister, userLogin, userLogout} from "../controller/auth.controller.js"

const router =  Router()


router.route("/register").post(userRegister)
router.route("/login").post(userLogin)
router.route("/logout").post(userLogout)
// router.route("/user").post(userAuthenticate)



export const   authRouter  =  router;
