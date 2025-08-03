const { filters } = require('../../../models/filtering');
const express = require('express');

const router = express.Router();

router.get('/', async (req, res) => {
    
    try {
        
        const braceletsEssential = await filters('Bracelets - Essential', req.query);

        res.json(braceletsEssential);
    }

    catch (ex) {
        
        res.status(500).json('internal server error');
    }
});

module.exports = router;