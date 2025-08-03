const { filters } = require('../../models/filtering');
const express = require('express');

const router = express.Router();

router.get('/', async (req, res) => {
    
    try {

        const pendants = await filters('Pendants', req.query);

        res.json(pendants);
        
    }

    catch (ex) {
        
        res.status(500).json('internal server');
    }
});

module.exports = router;

