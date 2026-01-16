import User from '../../DB/model/user.model.js';
export const profile   = async(email)=>{
    const user = await User.findOne({where:{email}})
    if(!user){
    throw new Error("User not found");
    }
    return user
}
export const updateUser  =async (id,inputs)=>{
    const user=await User.findByPk(id)
    if(!user){
        throw new Error('User not found');
    }
    await user.update(inputs, { validate: false });
    await user.save({ validate: false });
    return user
}
export const profilebypk   = async(id)=>{
    const user = await User.findByPk(id,{attributes:{exclude:['role']}});
    if(!user){
    throw new Error("User not found");
    }
    return user
}