import { Request, Response, NextFunction } from 'express';
import {
  ApiOperation,
  ApiParam,
  ApiResponse,
  Get,
  Post,
} from '../decorators/swagger.decorator';
import authService from '../services/lead.service';
import 'reflect-metadata';
import { UAParser } from 'ua-parser-js';
import { HttpException } from "../middleware/error.middleware";

class AuthController {

  /**
   * Getting all leads
   */
  async getAllLeads(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.getLeads(req.query);
      res.json(result);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Server error', error });
    }
  }

  @ApiOperation('create a lead')
  @ApiResponse(200, 'lead created sucessfully')
  @ApiResponse(500, 'Internal server error.')
  @Post('/register')
  public async createLead(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      if (!data.phone) {
        return res.status(400).send({ message: 'Phone is required.' });
      }
      // Extract the user-agent string from the request headers
      const userAgentString = req.headers["user-agent"];
      const parser = new UAParser(userAgentString);
      const parsedData = parser.getResult();

      const deviceInfo = {
        browser: parsedData.browser?.name || '',
        version: parsedData.browser?.version || '',
        os: parsedData.os?.name || '',
        platform: parsedData.cpu?.architecture || '',
        device: parsedData.device?.type || 'desktop',
      };

      // Pass data and utmData
      await authService.createleadData(data, deviceInfo);
      res.status(200).send({
        "success": true,
        "statusCode": 200,
        "data": {
          "message": "lead created successfully"
        },
      }
      );
    } catch (error) {
      next(error);
    }
  }

}



// Define the basePath metadata after the class definition
Reflect.defineMetadata('basePath', '/lead', AuthController);

export default AuthController;
