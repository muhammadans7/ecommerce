module.exports = function (req, res, next) {

    // 401 unauthorized
    // 403 forbidden
    // 404 not found
    // 400 wrong input
    
    if (!req.user.isAdmin) return res.status(403).send('access denied');

    next();
}

