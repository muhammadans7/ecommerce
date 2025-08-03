const { filters } = require('../../../models/filtering');
const express = require('express');

const router = express.Router();

router.post('/', async (req, res) => {
    
    try {

        const bracelets = await filters('Bracelets', req.query);

        res.json(bracelets);
        
    }

    catch (ex) {
        
        res.status(500).json('internal server error');
    }
})

module.exports = router;

