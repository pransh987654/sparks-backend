import { Router, Request, Response, NextFunction } from 'express';
 import UserController from '../controllers/user.controller';

 const userController = new UserController();
const router = Router();

// Route to signup 
router.post('/signup', (req: Request, res: Response, next: NextFunction) => {
    userController.signUp(req, res, next).catch(next);
});

 // Route to login
router.post('/login', (req: Request, res: Response, next: NextFunction) => {
    userController.login(req, res, next).catch(next);
});


// Export the consolidated router
export const userRoutes = {
  path: '/user',
  router,
};