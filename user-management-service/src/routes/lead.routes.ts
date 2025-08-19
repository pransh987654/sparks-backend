import { Router, Request, Response, NextFunction } from 'express';
import AuthController from '../controllers/lead.controller';
import {verifyAccessToken} from '../middleware/auth.middlware'

const authController = new AuthController();
const router = Router();

router.get('/leads', (req: Request, res: Response, next: NextFunction) => {
  authController.getAllLeads(req, res, next).catch(next);
});

router.post('/register', (req: Request, res: Response, next: NextFunction) => {
  authController.createLead(req, res, next).catch(next);
});

// Export the consolidated router
export const authRoutes = {
  path: '/lead',
  router,
};
