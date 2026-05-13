const router = require('express').Router();

const {
    getAllTasks,
    createTask,
    updateTask
} = require('../controllers/task.controller');

router.get('/',getAllTasks);

router.post('/',createTask);

router.patch('/:id',updateTask);

module.exports = router;