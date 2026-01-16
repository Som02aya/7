import { Comment, User, Post } from '../../DB/model/index.js';
export const bulking   = async(inputs)=>{
    const comment = await Comment.bulkCreate(inputs)
    return comment
}

export const updateComment  = async(commentId, userId, content)=>{
    
  const comment = await Comment.findByPk(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  if (comment.userId !== userId) {
    throw new Error("You are not authorized to update this comment");
  }
  comment.content = content;
  await comment.save();

    return comment
}

export const findorcreate   = async(postId, userId, content)=>{
   const [comment, created] = await Comment.findOrCreate({
    where: { postId, userId, content },
    defaults: { postId, userId, content }
  });

  return { comment, created };
}


export const searchComments = async (word) => {
    const result = await Comment.findAndCountAll({
        where: {
            content: {
                [Op.like]: `%${word}%` 
            }
        },
        attributes: ['id', 'content', 'postId', 'userId'] 
    });

    return result; 
}

export const getThreeNewestComments = async (postId) => {
    const comments = await Comment.findAll({
        where: { postId },
        order: [['createdAt', 'DESC']], 
        limit: 3, 
        attributes: ['id', 'content', 'userId', 'createdAt'] 
    });

    return comments;
}

export const getCommentDetailsById = async (commentId) => {
    const comment = await Comment.findByPk(commentId, {
        include: [
            {
                model: User,
                attributes: ['id', 'name'] 
            },
            {
                model: Post,
                attributes: ['id', 'title'] // معلومات البوست المطلوبة
            }
        ],
        attributes: ['id', 'content', 'createdAt'] 
    });

    if (!comment) {
        throw new Error('Comment not found');
    }

    return comment;
};