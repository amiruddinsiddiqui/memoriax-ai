import mongoose from "./../config/db.js"


const reconciliationLockSchema = new mongoose.Schema({
    userId: {
        type: String,
        unique: true
    },
    scheduledAt: {
        type: Date,
        default: Date.now
    }
});

export const ReconciliationLock = mongoose.model("ReconciliationLock", reconciliationLockSchema);
