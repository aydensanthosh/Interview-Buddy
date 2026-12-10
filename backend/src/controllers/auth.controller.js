const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const blackListTokenModel = require('../models/blacklist.model');
const { extractToken } = require('../middlewares/auth.middleware');

function getAuthCookieOptions(req, { includeMaxAge = false } = {}) {
    const forwardedProto = req.get('x-forwarded-proto');
    const proto = typeof forwardedProto === 'string'
        ? forwardedProto.split(',')[0].trim().toLowerCase()
        : '';
    const isSecure = Boolean(req.secure || proto === 'https');
    const options = {
        httpOnly: true,
        secure: isSecure,
        sameSite: isSecure ? 'none' : 'lax',
        path: '/',
    };

    if (includeMaxAge) {
        options.maxAge = 24 * 60 * 60 * 1000;
    }

    return options;
}

/**
 * @name registerUserController
 * @description Register a new user, expecs username email and passwords and returns and error if not there. creates a token for the user and sets it into the to browsers cookies.
 * @access Public
 * @param {*} req 
 * @param {*} res 
 */
async function regsiterUserController(req,res){
const {username, email, password} = req.body || {};

if(!username || !email || !password){
    return res.status(400).json({
        message:"Please Provide valid Username, Email and Password"
    })
}

const isUserAlreadyExists = await userModel.findOne({$or:[{username},{email}]})

if(isUserAlreadyExists){
    if(isUserAlreadyExists.username==username){
        return res.status(400).json({
            message:"Username already Taken!!"
        })
    }
    if(isUserAlreadyExists.email==email){
        return res.status(400).json({
            message:"User already exists with Email Id"
        })
    }
}

const hash = await bcrypt.hash(password,10);
//(password, 10  ) The 10 here is the work factor of bcrypt, which determines how many times the hashing algorithm is applied to the password. A higher work factor means more iterations and thus more security, but it also means more time to compute the hash. A work factor of 10 is generally considered a good balance between security and performance for most applications.

const user = await userModel.create({
    username,
    email,
    password:hash
})

const token = jwt.sign({
    id:user._id,
    user:username}, process.env.JWT_SECRET_KEY,{expiresIn: "1d"})

res.cookie("token", token, getAuthCookieOptions(req, { includeMaxAge: true }))

return res.status(201).json({
    Message:"User Registered Successfully!!",
    token,
    user:{
        id:user.id,
        username:user.username,
        email:user.email,
    }
})

}
/**
 * @name loginUserController
 * @description Login the User with correct email and passwrod, sets the token in the cookie to see if they have the correct credentials for the other operations. 
 * @access Public
 */
async function loginUserController(req,res){
    const {email, password} = req.body || {};

    if (!email || !password) {
        return res.status(400).json({ message: "Please provide email and password." });
    }

    const isUserExists = await userModel.findOne({email});
    
    if(!isUserExists){
        return res.status(404).json({message:"User not found"});
    }

    const user= isUserExists;

    const isPasswordValid =await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.status(400).json({ message: "Invalid password. Failed to log in." });
    }

    const token = jwt.sign({
    id:user._id,
    user:user.username}, process.env.JWT_SECRET_KEY,{expiresIn: "1d"});

    res.cookie("token", token, getAuthCookieOptions(req, { includeMaxAge: true }));

    res.status(200).json({
        message:"User logged in Succesfully", 
        token,
        user:{
            user_id:user._id,
            username:user.username,
            user_email:user.email}})


}
/**
 * @name logoutUserController 
 * @description Logout the user by blacklisting the token and clearing the cookie
* @access Private
*/
async function logoutUserController(req,res){
    const token = extractToken(req);
    const cookieOptions = getAuthCookieOptions(req);

    if (token) {
        await blackListTokenModel.create({ token });
    }

    res.clearCookie("token", cookieOptions);

    return res.status(200).json({ message: "User logged out successfully" });
}



async function GetMeController(req,res){
    const user = await userModel.findById(req.user.id);
    if (!user) {
        return res.status(401).json({ message: "User not found" });
    }

    res.status(200).json({
        message:"User fetched successfully", 
        user:{
            user_id:user._id,
            username:user.username,
            user_email:user.email
            }
        });

}


module.exports={
    regsiterUserController,
    loginUserController,
    logoutUserController,
    GetMeController,
}