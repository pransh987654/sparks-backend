import { Schema, model, Document } from 'mongoose';

// Interface for User document
export interface ILead extends Document {
  name?: string;
  email?: string;
  phone?: string
  university?: string;
  companyName?: string;
  inquiryType?: string;
  message?: string;
  utmData?: {
    utmAdgroupId?: string;
    utmCreativeId?: string;
    utmDevice?: string;
    utmNetwork?: string;
    utmCampaignId?: string;
    utmMatchType?: string;
    utmKeyword?: string;
    utmPlacement?: string;
    utmSource?: string;
    utmCampaign?: string;
    utmMedium?: string;
    utmURL?: string,
    utm_term?: string,
    utm_content?: string
  };
  deviceInfo?: {
    browser?: string;
    os?: string;
    platform?: string;
    version?: string;
    device?: string
  };
  createdAt?: Date;
  updatedAt?: Date;
}
const leadSchema = new Schema<ILead>(
  {
    name: { type: String },
    email: { type: String },
    phone: { type: String},
    companyName: {type: String},
    inquiryType: {type: String},
    university: {type: String},
    message: {type: String},
    utmData: {
      utmAdgroupId: String,
      utmCreativeId: String,
      utmDevice: String,
      utmNetwork: String,
      utmCampaignId: String,
      utmMatchType: String,
      utmKeyword: String,
      utmPlacement: String,
      utmSource: String,
      utmCampaign: String,
      utmMedium: String,
      utmURL: String,
      utm_term: String,
      utm_content: String
    },
    deviceInfo: {
      browser: String,
      os: String,
      platform: String,
      version: String,
      device: String
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);


const Lead = model<ILead>('Lead', leadSchema);
export default Lead;
