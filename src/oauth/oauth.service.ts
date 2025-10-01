import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

interface MedplumTokenResponse {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  token_type: string;
}

@Injectable()
export class OAuthService {
  private readonly logger = new Logger(OAuthService.name);

  async getAccessToken(): Promise<string> {
    const clientId = process.env.MEDPLUM_CLIENT_ID;
    const clientSecret = process.env.MEDPLUM_CLIENT_SECRET;
    const baseUrl = process.env.MEDPLUM_BASE_URL; // 👈 from .env

    if (!clientId || !clientSecret) {
      throw new Error('MEDPLUM_CLIENT_ID or MEDPLUM_CLIENT_SECRET not set');
    }
    if (!baseUrl) {
      throw new Error('MEDPLUM_BASE_URL not set');
    }

    this.logger.log('Fetching access token from Medplum...');

    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      const response = await axios.post<MedplumTokenResponse>(
        `${baseUrl}/oauth2/token`, // ✅ use env base URL
        new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: clientId,
          client_secret: clientSecret,
          scope: 'openid profile email fhirUser offline_access',
        }).toString(),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
      );

      // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
      return response.data.access_token;
    } catch (err) {
      this.logger.error('Failed to fetch access token', err);
      throw new Error('Could not fetch access token');
    }
  }
}
