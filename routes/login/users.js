const express = require('express');
const { User, validate, transporter } = require('../../models/user');
const config = require('config');
const crypto = require('crypto');

const router = express.Router();

router.post('/', async (req, res) => {

    try {
        

        const { error } = validate(req.body);
        if (error) return res.status(400).json(error.details[0].message);

        // Generate a secure 6-digit OTP
        const otp = crypto.randomInt(100000, 999999).toString();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // Expires in 10 minutes

        let user = await User.findOne({ email: req.body.email });
        if (!user) {

            user = new User({
                email: req.body.email
            });
        }

        user.otp = otp;
        user.otpExpires = otpExpires;

        await user.save();

        // sending email

        const mailOptions = {
            from: config.get("EMAIL_USER"),
            to: req.body.email,
            subject: "Your OTP Code",
            text: `Your OTP code is ${otp}. It will expire in 10 minutes.`,
        };

        transporter.sendMail(mailOptions, (err, info) => {

            if (err) {

                console.error("Error sending OTP:", err);
                return res.status(500).json({ message: "Failed to send OTP" });

            }

            res.json({ message: "OTP sent successfully" });
        });
    }

    catch (ex) {
        
        res.status(500).json('internal server error');
    }

});

module.exports = router;




