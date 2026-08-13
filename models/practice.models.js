const mongoose = require('mongoose');
const practiceSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 100,
    },
    lastName: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 100,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    activeStatus: {
        type: Boolean,
        default: true,
    },
    userId: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }

});

const practiceModel = mongoose.model('Practice', practiceSchema);
exports.practiceModel = practiceModel;