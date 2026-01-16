
import sequelize from "./DB/connection.db.js";
import { NODE_ENV, port } from '../config/config.service.js'
import { authRouter, userRouter, postRouter,commentRouter } from './modules/index.js'
import express from 'express'
import { User, Post , Comment} from './DB/model/index.js';
 async function bootstrap() {
    const app = express()
    //convert buffer data
    app.use(express.json())
    await User.sync({ force: false });
    await Post.sync({ force: false });
    await Comment.sync({ force: false });
   
    //application routing
    app.get('/', (req, res) => res.send('Hello World!'))
    app.use('/auth', authRouter)
    app.use('/user', userRouter)
    app.use('/posts', postRouter)
   app.use('/comments', commentRouter)
   
    //invalid routing
    app.use('{/*dummy}', (req, res) => {
        return res.status(404).json({ message: "Invalid application routing" })
    })

    //error-handling
    app.use((error, req, res, next) => {
        const status = error.cause?.status ?? 500
        return res.status(status).json({
            error_message:
                status == 500 ? 'something went wrong' : error.message ?? 'something went wrong',
            stack: NODE_ENV == "development" ? error.stack : undefined
        })
    })
    
    app.listen(port, () => console.log(`Example app listening on port ${port}!`))
    sequelize
  .authenticate()
  .then(() => {
    console.log(" Database connected successfully");
  })
  .catch((error) => {
    console.log(" Database connection failed");
    console.log(error);
  });

}
export default bootstrap