const {Router} = require("express");
const authRouter = Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post('/register',authController.regsiterUserController);

/**
 * @route POST /api/auth/login
 * @description Login for user
 * @access Public
 */
authRouter.post('/login',authController.loginUserController);


/**
 * @route POST /api/auth/logout
 * @description Logout the user by blacklisting the token and clearing the cookie
 * @access Private
 */
authRouter.post('/logout', authController.logoutUserController);

authRouter.post('/test', async (req, res) => {
    console.log('--- 1. Entered /auth/test route ---');
    return res.status(200).json({ message: 'test route working' });
});
    
/**
 * @route GET /api/auth/get-me
 * @description Get the logged-in user's information
 * @access Private
 */

authRouter.get('/get-me',authMiddleware.authUser, authController.GetMeController);


module.exports = authRouter;