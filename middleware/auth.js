const config = require('config');
const jwt = require('jsonwebtoken');

function auth(req, res, next) {
    
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).send('access denied');

    try {

        const decoded = jwt.verify(token, config.get('jwtwebtoken'));
        req.user = decoded;

        
        next();
        
    }
    catch  {
        
        res.status(400).send('wrong input');
    }
}

module.exports = auth;