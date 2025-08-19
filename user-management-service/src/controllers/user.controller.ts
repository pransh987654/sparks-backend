import { Request, Response, NextFunction } from 'express';
import {
    ApiOperation,
    ApiParam,
    ApiResponse,
    Get,
    Post,
} from '../decorators/swagger.decorator';
import UserService from '../services/user.service';
import 'reflect-metadata';

class UserController {
    /**
     * Signup user
     */
    @ApiOperation('signup user')
    @ApiResponse(200, 'user register sucessfully.')
    @ApiResponse(500, 'Internal server error.')
    @Post('/signup')
    public async signUp(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await UserService.signUp(req.body);

            res.status(200).json({
                status_code: 200,
                success: true,
                message: 'Profile created successfully.',
              });
              
        } catch (error) {
            next(error);
        }
    }

    /**
 * Login user
 */
    @ApiOperation('Login user')
    @ApiResponse(200, 'Login successful.')
    @ApiResponse(401, 'Invalid email or password.')
    @ApiResponse(500, 'Internal server error.')
    @Post('/login')
    public async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const result = await UserService.login(email, password);
            res.status(200).json({
                status_code: 200,
                success: true,
                message: 'Request processed successfully.',
                data: result,
              });
              
        } catch (error) {
            next(error);
        }
    }

}

// Define the basePath metadata after the class definition
Reflect.defineMetadata('basePath', '/user', UserController);

export default UserController;
