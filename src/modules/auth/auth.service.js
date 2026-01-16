import User from '../../DB/model/user.model.js';
export const signup = async (inputs) => {
   const {name ,email,password}=inputs;
   const checkuser = await User.findOne({where:{email}})
   console.log(checkuser);
   if(checkuser){
   throw new Error("Email already exists");
   }
   const NEWUser=User.build({
    name,email,password
   })
   await NEWUser.save();
   return User
}
