const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const config = require('config');

const schema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        min: 3,
        max: 1024
    },
    email: {
        type: String,
        required: true,
        unique: true,
        max: 1024
    },
    password: {
        type: String,
        required: true,
        min: 6,
        max: 1024
    },
    isAdmin: {
        type: Boolean,
        required: true
    }
});

schema.methods.generateAuthToken = function () {
    
    const token = jwt.sign({ _id: this._id, isAdmin: this.isAdmin }, config.get('jwtwebtoken'));

    return token;
}

const Admin = mongoose.model('Admin', schema);

exports.Admin = Admin;