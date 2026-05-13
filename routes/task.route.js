const router = require('express').Router();

const {
    getAllTasks,
    createTask,
    updateTask
} = require('../controllers/task.controller');

router.get('/',getAllTasks);

router.post('/',createTask);

router.patch('/',updateTask);

module.exports = router;