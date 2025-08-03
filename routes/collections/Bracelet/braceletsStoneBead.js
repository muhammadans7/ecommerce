const { filters } = require("../../../models/filtering");
const express = require("express");

const router = express.Router();

router.get('/', async (req, res) => {
    
    try {

        const braceletStoneBead = filters('Bracelets - StoneBead', req.query);

        res.json(braceletStoneBead);
        
    }

    catch (ex) {
        
        res.status(500).json('internal server error');
    }
})

module.exports = router;
