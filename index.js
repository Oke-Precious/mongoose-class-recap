const express = require('express');
const app = express();
app.use(express.json());
require('dotenv').config();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { practiceModel } = require('./models/practice.models');
const port = process.env.PORT;
const uri = process.env.MONGOOSE_URI;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


mongoose.connect(uri)
    .then(() => {
        console.log('Connected to MongoDB SUccessfully');
    })
    .catch((err) => {
        console.log('Error connecting to MongoDB:', err);
    });

app.set('view engine', 'ejs');

app.post('/postit', async (req, res) => {
    try {
        const newUser = new practiceModel({
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            email: req.body.email,
            password: req.body.password,
            userId: req.body.userId,
            createdAt: new Date(),
        });
        const savedUser = await newUser.save();
        console.log('Saved User:', savedUser);
        res.status(201).json(
            {
                status: 'success',
                message: 'User created successfully',
                savedUser
            }
        );
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
app.get('/getit', async (req, res) => {
    try {
        const users = await practiceModel.find();  
        res.status(200).json({
            status: 'success',
            message: 'Users retrieved successfully',
            users
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.get('/getit/:id', async (req, res) => {
    try {
        const user = await practiceModel.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({
            status: 'success',
            message: 'User retrieved successfully',
            user
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.put('/update/:id', async (req, res) => {
    try{
        const updatedUser= await practiceModel.findByIdAndUpdate(req.params.id, req.body, { new: true }); 
        res.status(200).json({
            status: 'success',
            message: 'User updated successfully',
            updatedUser
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.delete('/delete/:id', async (req, res) => {
    try{
        const deletedUser = await practiceModel.findByIdAndDelete(req.params.id);
        res.status(200).json({
            status: 'success',
            message: 'User deleted successfully',
            deletedUser
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});