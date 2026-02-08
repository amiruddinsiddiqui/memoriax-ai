import mongoose from "@project/shared/db"
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    }
}, {timestamps:true});


userSchema.pre('save', async function() {
    const user = this;
    if(!user.isModified('password')) return;

    try {
        const salt = await bcrypt.genSalt(7);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        user.password = hashedPassword;
    } catch (e) {
        throw e;
    }
})

userSchema.methods.comparePassword = async function(password) {
    try {
        return await bcrypt.compare(password, this.password);
    } catch (e) {
        throw e;
    }
}

const User = mongoose.model('users', userSchema);

export default User;