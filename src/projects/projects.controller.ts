import { Controller, Get, Param } from '@nestjs/common';
import { ProjectsService } from './projects.service';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get(':projectId/bots')
  getBots(@Param('projectId') projectId: string) {
    return this.projectsService.getProjectBots(projectId);
  }
}
