const fetch = require('node-fetch');
import qs from 'qs';

class ApiService {
  
    private async makeRequest(url: string, config: {
        method: string,
        headers?: Record<string, string>,
        params?: Record<string, string>,
        body?: any,
      }) {
        const headers = {
          ...config.headers,
        };
    
        // Handle query parameters
        const queryParams = config.params ? `?${qs.stringify(config.params)}` : '';
        const response = await fetch(`${url}${queryParams}`, {
          method: config.method,
          headers,
          body: config.body ? JSON.stringify(config.body) : undefined,
        });
    
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      }

    async createSuperleapLead(leadData: any) {
        const url = process.env.SUPER_LEAP_URI || '';
        return this.makeRequest(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: leadData,
        });
    }
}


export default new ApiService();