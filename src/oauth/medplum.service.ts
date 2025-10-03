import { Injectable, Logger } from '@nestjs/common';
import { MedplumClient } from '@medplum/core';
import fetch from 'node-fetch';

@Injectable()
export class MedplumService {
  private readonly logger = new Logger(MedplumService.name);

  private async initMedplum(
    clientId: string,
    clientSecret: string,
  ): Promise<MedplumClient> {
    const medplum = new MedplumClient({
      baseUrl: 'http://localhost:8103',
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      fetch: fetch as any,
      clientId,
      clientSecret,
    });

    try {
      if (!medplum.getAccessToken()) {
        await medplum.startClientLogin(clientId, clientSecret);
        this.logger.log('Medplum authentication successful');
      }
      return medplum;
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      this.logger.error('Medplum authentication failed', err.message || err);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new Error(`Medplum authentication failed: ${err.message || err}`);
    }
  }

  async getBots(clientId: string, clientSecret: string, projectId?: string) {
    try {
      const medplum = await this.initMedplum(clientId, clientSecret);

      if (projectId) {
        this.logger.log(`Fetching bots for project: ${projectId}`);
      }

      const bots = await medplum.searchResources('Bot');

      return bots;
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      this.logger.error('Error fetching bots', err.message || err);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new Error(`Could not fetch bots: ${err.message || err}`);
    }
  }
}
