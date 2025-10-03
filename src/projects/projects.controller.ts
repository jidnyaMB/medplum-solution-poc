import { Body, Controller, Param, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { Bot } from '@medplum/fhirtypes';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Post(':projectId/bots')
  async getBots(
    @Param('projectId') projectId: string,
    @Body() body: { clientId: string; clientSecret: string },
  ): Promise<Bot[]> {
    const { clientId, clientSecret } = body;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return await this.projectsService.getProjectBots(
      projectId,
      clientId,
      clientSecret,
    );
  }
}
