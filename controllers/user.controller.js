const User = require('../models/user.model');

const registerUser = async(req,res) => {
    try{
        const newUser = await User.create(req.body);

        return res.json({
            message: `user registered successfully!`,
            data: newUser
        });
    }
    catch(error){
        return res.status(500).json({
            error: error.message
        });
    }
};

const loginUser = async(req,res) => {
    try{
        const user = await User.findOne(req.body);

        return res.json({
            message: `Logged in successfully!`,
            data: user
        });
    }
    catch(error){
        return res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};