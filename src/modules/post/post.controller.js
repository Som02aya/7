import { Router } from "express";
import { creatpost,deletation,getPostsDetails,getPostsWithCommentCount} from "./post.service.js";
const router=Router()

router.post("/" , async(req,res,next)=>{

    const result  = await creatpost(req.body)
    return res.status(200).json({message:"post created" , result})
})

router.delete("/:postId" , async(req,res,next)=>{
    const postId = req.params.postId;
    const currentUserId = req.body.userId; 
    const result  = await deletation(postId,currentUserId)
    return res.status(200).json( result)
})

router.get('/details', async (req, res, next) => {
   const result = await getPostsDetails();
   return res.status(200).json({ message: 'Posts with details', result });
});

router.get('/comment-count', async (req, res, next) => {
   const result = await getPostsWithCommentCount();
   return res.status(200).json({ message: 'Posts with comments counts', result });
});
export default router