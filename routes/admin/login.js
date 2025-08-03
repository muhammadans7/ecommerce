const { Admin } = require('../../models/admin');
const express = require('express');
const bcrypt = require('bcrypt');
const Joi = require('joi');

const router = express.Router();



router.post('/', async (req, res) => {

    try {
        
        const { error } = validate(req.body);
        if (error) return res.status(400).send(error.details[0].message);

        let user = await Admin.findOne({ email: req.body.email });
        if (!user) return res.status(400).send('invalid email or password');

        const isValidPassword = await bcrypt.compare(req.body.password, user.password);
        if (!isValidPassword) return res.status(400).send('invalid email or password');

        const token = user.generateAuthToken();
        res.json(token);
    }

    catch (ex) {
        res.status(500).json('internal server error')
    }

    
});

function validate(req) {
    
    const schema = Joi.object({
        email: Joi.string().required().max(1024).email(),
        password: Joi.string().required().min(6).max(1024)
    });

    return schema.validate(req);
}

module.exports = router;