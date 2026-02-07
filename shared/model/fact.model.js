// import mongoose from 'mongoose';
import mongoose from "./../config/db.js"


const factSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true,
        index: true // Single index for quick user-lookup
    },
    factId: {
        type: String,
        required: true,
        unique: true
    },
    vectorId: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['preference', 'habit', 'bio', 'work', 'other']
    },
    text: {
        type: String,
        required: true
    }
}, { timestamps: true });

// Compound Index: Essential for the "Sync" worker to check for existing categories quickly
factSchema.index({ userId: 1, category: 1 });

export const Facts = mongoose.model('Facts', factSchema);