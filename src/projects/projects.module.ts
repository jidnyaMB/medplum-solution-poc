import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { MedplumService } from '../oauth/medplum.service';
import { OAuthService } from 'src/oauth/oauth.service';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService, MedplumService, OAuthService],
})
export class ProjectsModule {}
