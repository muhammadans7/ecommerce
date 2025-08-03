const { filters } = require('../../models/filtering');
const express = require('express');

const router = express.Router();

// getting all chains and filtering it
router.get('/', async (req, res) => {
    
    try {

        const chains = await filters('Chains', req.query);

        res.json(chains);
        
    }

    catch (ex) {

       
        
        res.status(500).json('internal server error', ex.message);
    }
});


module.exports = router;

