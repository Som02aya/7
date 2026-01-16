import authRouter from './auth/auth.controller.js';
import userRouter from './user/user.controller.js';
import postRouter from './post/post.controller.js';
import commentRouter from './comment/comment.controller.js';

export { authRouter, userRouter };
export { default as postRouter } from './post/post.controller.js';
export { default as commentRouter  } from './comment/comment.controller.js';