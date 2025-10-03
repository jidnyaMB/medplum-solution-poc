import { Injectable, Logger } from '@nestjs/common';
import { MedplumService } from '../oauth/medplum.service';
import { Bot } from '@medplum/fhirtypes';

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);

  constructor(private readonly medplumService: MedplumService) {}

  async getProjectBots(
    projectId: string,
    clientId: string,
    clientSecret: string,
  ): Promise<Bot[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const bots = await this.medplumService.getBots(clientId, clientSecret);
      return bots as Bot[];
    } catch (error: any) {
      this.logger.error(`Failed to fetch bots for project ${projectId}`, error);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new Error(`Failed to fetch bots: ${error.message}`);
    }
  }
}
