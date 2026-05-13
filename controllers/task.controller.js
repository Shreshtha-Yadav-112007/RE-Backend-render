const Task = require('../models/task.model');

let taskCache = {
    data: null,
    timestamp: null
};

const getAllTasks = async(req,res) => {
    try{
        if(taskCache.data && Date.now()-taskCache.timestamp < 60000){
            return res.json({
                source: `cache`,
                data: taskCache.data
            });
        }

        const tasks = await Task.find({});

        taskCache = {
            data: tasks,
            timestamp: Date.now()
        };

        return res.json({
            source: `database`,
            data: tasks
        });
    }
    catch(error){
        return res.status(500).json({
            error: error.message
        });
    }
};

const createTask = async(req,res) => {
    try{
        const newTask = await Task.create(req.body);

        taskCache.data = null;

        return res.json({
            message: `new task created!`,
            data: newTask
        });
    }
    catch(error){
        return res.status(500).json({
            error: error.message
        });
    }
};

const updateTask = async(req,res) => {
    try{
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true} 
        );

        taskCache.data = null;

        return res.json({
            message: `Task updated successfully!`,
            data: updatedTask
        });
    }
    catch(error){
        return res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    getAllTasks,
    createTask,
    updateTask
};