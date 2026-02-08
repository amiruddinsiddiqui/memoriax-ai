import User from "../models/user.model.js";


export const userSignupService = async (user) => {
    try {
        const { email, password } = user;
        await User.create({email, password});
    } catch (e) {
        console.log(e)
        if (e.code === 11000) {
            throw new Error("Email already registered");
        }
        throw e;
    }
}


export const userLoginService = async (user) => {
    try {
        const { email } = user;
        return await User.findOne({email})
    } catch (e) {
        console.log(e)
        throw e;
    }
}