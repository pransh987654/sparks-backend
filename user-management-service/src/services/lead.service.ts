import AuthRepository from '../repositories/lead.repository';
import ApiService from "../utils/api.service"
import { ILead } from '../models/lead.model';
import SqsHandler from "../utils/sqsHandler";
import { isEmailValid, isPhoneValid } from "../utils/validation.utils";
import { HttpException } from "../middleware/error.middleware";
import jwt from 'jsonwebtoken';

import { v4 as uuidv4 } from 'uuid';
import fetch from 'node-fetch';
import { error } from 'console';


class AuthService {

  public async getLeads(queryParams: any) {
    const { email, phone, university, programName, page = '1', limit = '10' } = queryParams;

    // Convert pagination values to numbers
    const pageNum = parseInt(page as string, 10) || 1;
    const limitNum = parseInt(limit as string, 10) || 10;

    const filters: any = {};
    if (email) filters.email = email;
    if (phone) filters.phone = phone;
    if (programName) filters.programName = programName;

    const { leads, total } = await AuthRepository.findLeads(filters, pageNum, limitNum);

    return {
      success: true,
      data: leads,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    };
  }


  public async createleadData(Data: any, deviceInfo: any): Promise<ILead | null> {
    try {
      const userData = {
        ...Data,
        deviceInfo,
      };
      let localDb
      localDb = await AuthRepository.createUser(userData);
      // if (localDb && localDb.email) {
      //   await SqsHandler.sendMessage({
      //     phone: localDb.email,  
      //     name: localDb.name,
      //     email: localDb.email
      //   });
      // }

      return localDb

    } catch (error) {
      console.error("Error during profile update:", error);
      throw error;
    }
  }
}

export default new AuthService();
