require('dotenv').config();

const mongoose = require('mongoose');
const express = require('express');

const app = express();
app.use(express.json());

const taskRoutes = require('./routes/task.route');
const userRoutes = require('./routes/user.route');

app.use('/tasks',taskRoutes);
app.use('/users',userRoutes);

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT;

app.get('/',(req,res)=>{
    res.send(`Hello world!`);
});

const connectDB = async(req,res) => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log(`Successfully connected to DB!`);
    }
    catch(error){
        console.log(`Error while connecting to MongoDB: ${error}`);
    }
};

connectDB();

app.listen(PORT, ()=> {
    console.log(`Server is running on port http://localhost:${PORT}`);
})