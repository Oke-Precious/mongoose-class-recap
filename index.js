const express = require('express');
const app = express();
require('dotenv').config();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const port = process.env.PORT;
const uri = process.env.MONGOOSE_URI;

mongoose.connect(uri)
    .then(() => {
        console.log('Connected to MongoDB SUccessfully');
    })
    .catch((err) => {
        console.log('Error connecting to MongoDB:', err);
    });