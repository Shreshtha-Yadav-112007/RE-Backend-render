const router = require('express').Router();

const {
    registerUser,
    loginUser
} = require('../controllers/user.controller');

router.post('/',registerUser);

router.get('/',loginUser);

module.exports = router;