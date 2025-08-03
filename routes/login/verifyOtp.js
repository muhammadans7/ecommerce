const { User } = require('../../models/user');
const express = require('express');
const Joi = require('joi');

const router = express.Router();

router.post('/', async (req, res) => {

    try {
        
        const { error } = validate(req.body);
        if (error) return res.status(400).json(error.details[0].message);

        const user = await User.findOne({ email: req.body.email });

        if (!user || user.otp !== req.body.otp || new Date() > user.otpExpires) {
            return res.status(400).json({ message: "Invalid or expired OTP" });
        }

        // OTP verified, remove OTP from DB
        user.otp = null;
        user.otpExpires = null;

        await user.save();

        res.json({ message: "OTP verified successfully" });
    }

    catch (ex) {
        res.status(500).json('internal server error')
    }

});

function validate(req) {
    
    const schema = Joi.object({
        email: Joi.string().required().max(50).email(),
        otp: Joi.string().required()
    });

    return schema.validate(req);
}

module.exports = router;