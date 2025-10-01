// src/oauth/medplum.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { MedplumClient } from '@medplum/core';
import fetch from 'node-fetch';

@Injectable()
export class MedplumService {
  private readonly logger = new Logger(MedplumService.name);

  private medplum: MedplumClient;

  constructor() {
    // Initialize Medplum client
    this.medplum = new MedplumClient({
      baseUrl: 'http://localhost:8103', // Your local Medplum server
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      fetch: fetch as any,
    });
  }

  // Authenticate client using client credentials
  async authenticate() {
    try {
      const clientId = process.env.MEDPLUM_CLIENT_ID!;
      const clientSecret = process.env.MEDPLUM_CLIENT_SECRET!;

      if (!clientId || !clientSecret) {
        throw new Error(
          'MEDPLUM_CLIENT_ID or MEDPLUM_CLIENT_SECRET missing in env',
        );
      }

      await this.medplum.startClientLogin(clientId, clientSecret);

      this.logger.log('Medplum authentication successful');
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      this.logger.error('Medplum authentication failed', err.message || err);
      console.error('Full authentication error:', err);
      throw err;
    }
  }

  // Fetch all bots for a project
  async getBots(projectId: string) {
    try {
      // Ensure we are authenticated
      if (!this.medplum.getAccessToken()) {
        await this.authenticate();
      }
      console.log('Access Token:', this.medplum.getAccessToken());
      console.log('Fetching bots for project:', projectId);
      console.log(this.medplum, 'medplum client instance');

      // Fetch bots using the Medplum search API
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const bots = await this.medplum.searchResources('Bot');

      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return bots;
    } catch (err) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      this.logger.error('Error fetching project bots', err.message || err);
      throw new Error('Could not fetch project bots');
    }
  }
}
