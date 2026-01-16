import { Router } from "express";
import { bulking,updateComment,findorcreate,searchComments,getThreeNewestComments,getCommentDetailsById} from "./comment.service.js";
import { Op } from 'sequelize';
const router=Router()

router.get("/" , (req,res,next)=>{
    const result  = profile(req.query.id)
    return res.status(200).json({message:"Profile" , result})
})

router.post("/" , async(req,res,next)=>{
    
    const result  = await bulking(req.body)
    return res.status(200).json({message:"comment created" })
})

router.patch("/:commentId" ,async (req,res,next)=>{
    
  const { commentId } = req.params;
  const { userId, content } = req.body;

  const result = await updateComment(commentId, userId, content);

    return res.status(200).json({message:"comment updated" })
})

router.post("/find-or-create" , async(req,res,next)=>{
    const { postId, userId, content } = req.body;
    const result  = await findorcreate(postId, userId, content)
    return res.status(200).json({message:"comment retrive or create",result })
})

router.get("/search" ,async (req,res,next)=>{
    const { word } = req.query;
    const result  = await searchComments(word)
    return res.status(200).json({message:"result is" , result,total: result.count,comments: result.rows})
})

router.get('/newest/:postId', async (req, res, next) => {
    const { postId } = req.params;
    const result = await getThreeNewestComments(postId);
    return res.status(200).json({  message: "3 newest comments for the post", result });
})

router.get('/details/:id', async (req, res, next) => {
        const { id } = req.params;
        const result = await getCommentDetailsById(id);
 return res.status(200).json({message: "Comment with user and post details", result});

})

export default router