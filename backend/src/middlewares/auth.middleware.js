const jwt = require('jsonwebtoken');
const blackListTokenModel = require('../models/blacklist.model');


function extractToken(req) {
    if (req.cookies?.token) {
        return req.cookies.token;
    }

    const authHeader = req.get('authorization');
    if (typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')) {
        return authHeader.slice(7).trim() || null;
    }

    return null;
}

async function authUser(req, res, next){
    const token = extractToken(req);
    
    if(!token){
        return res.status(401).json({message:"No token found in cookies"});
    }

    const isBlacklisted = await blackListTokenModel.findOne({token});

    if(isBlacklisted){
        return res.status(401).json({message:"Token BlackListed, Not Authorized"});
    }
    try
        {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = decoded;
        next();
        }
    catch(error){
        return res.status(401).json({message:`Unexpected Error ${error}`});
    }
}



module.exports = {authUser, extractToken};