const mongoose = require('mongoose');
const Joi = require('joi');
const nodemailer = require('nodemailer');
const config = require('config')

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required : true,
        unique: true,
        max : 50
    },

    otp: String,
    otpExpires : Date

})

const User = mongoose.model('User', userSchema);

function validateUser(req) {
    const schema = Joi.object({
        email: Joi.string().required().max(50).email()
    });

    return schema.validate(req);
}
const transporter = nodemailer.createTransport({

    service: "gmail",
    auth: {
        user: config.get('EMAIL_USER'),
        pass: config.get('EMAIL_PASS')
    }

});

exports.User = User;
exports.validate = validateUser;
exports.transporter = transporter;