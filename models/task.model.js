const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    taskname: String,
    userId: {
        type: Number,
        index: true
    },
    status: String,
    priority: Boolean
});

taskSchema.index({status: 1, priority: 1});

module.exports = mongoose.model('Task',taskSchema);