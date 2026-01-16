import {Post} from '../../DB/model/post.model.js';
import {  User, Comment } from '../../DB/model/index.js';
import { escape } from 'mysql2';
import { Sequelize } from 'sequelize'

export const creatpost   = async(inputs)=>{
    const{title,content,userId}=inputs;
    const post = new Post({
        title: inputs.title,
        content: inputs.content,
        userId: inputs.userId,
    });
     await post.save(); 
     return post;
}

export const deletation =async(postId, currentUserId)=>{
    
    const post= await Post.findByPk(postId)
    if(!post){
    throw new Error('Post not found')  
    }
    if (post.userId!== currentUserId) { 
    throw new Error('You are not authorized to delete this post');
  }
  await post.destroy();
  return { message: 'Post deleted successfully' };
}

export const getPostsDetails = async () => {
  const posts = await Post.findAll({
    attributes: ['id', 'title'], 
    include: [
      {
        model: User,
        attributes: ['id', 'name'],
      },
      {
        model: Comment,
        attributes: ['id', 'content'],
      },
    ],
  });

  return posts;
};

export const getPostsWithCommentCount = async () => {
  const posts = await Post.findAll({
    attributes: [
      'id',
      'title',
      [Sequelize.fn('COUNT', Sequelize.col('Comments.id')), 'commentCount']
    ],
    include: [
      {
        model: Comment,
        attributes: []
      }
    ],
    group: ['Post.id']
  })

  return posts
}