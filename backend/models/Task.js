import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    title: {
        type: String,
        required: [true, 'Please add a text value'],
    },
    description: {
        type: String,
    },
    completed: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
