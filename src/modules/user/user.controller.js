import { Router } from "express";
import { profile, updateUser,profilebypk } from "./user.service.js";

const router=Router()

router.get("/by-email" , async(req,res,next)=>{
    const { email } = req.query;
    const result  = await profile(email)
    return res.status(200).json({message:"Profile" , result})
})
router.put("/:id" , async(req,res,next)=>{
    const result  = await updateUser (req.params.id,req.body)
    return res.status(200).json({message:"info updated successfully" , result})
})

router.get("/:id" , async(req,res,next)=>{
    const result  = await profilebypk(req.params.id)
    return res.status(200).json({message:"Profile excluding role" , result})
})
export default router;