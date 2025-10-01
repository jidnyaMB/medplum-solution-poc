// import { Injectable, Logger } from '@nestjs/common';
// import { OAuthService } from '../oauth/oauth.service';
// import axios from 'axios';

// export interface MedplumBot {
//   id: string;
//   name: string;
//   description?: string;
//   [key: string]: any;
// }

// @Injectable()
// export class ProjectsService {
//   private readonly logger = new Logger(ProjectsService.name);

//   constructor(private readonly oauthService: OAuthService) {}

//   async getProjectBots(projectId: string): Promise<MedplumBot[]> {
//     const baseUrl = process.env.MEDPLUM_BASE_URL;
//     if (!baseUrl) {
//       throw new Error('MEDPLUM_BASE_URL not set in environment variables');
//     }
//     let accessToken;
//     try {
//       accessToken = await this.oauthService.getAccessToken();
//       const url = `${baseUrl}/fhir/R4/Project/${projectId}/$bots`;
//       console.log('url', url);

//       const response = await axios.get<MedplumBot[]>(
//         `http://localhost:8103/fhir/R4/ProjectMembership?_count=100&_total=accurate&profile-type=Bot&project=Project/2498247e-5a33-49aa-a4e7-ff8b90a7c47e`, // ✅ FHIR-compliant endpoint
//         {
//           headers: {
//             Authorization: `Bearer ${accessToken}`,
//           },
//         },
//       );

//       return response.data;
//     } catch (err) {
//       console.log('accessToken', accessToken);
//         // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
//         console.log(err?.message);

//     //   this.logger.error(`Failed to fetch bots for project ${projectId}`, err);
//       throw new Error('Could not fetch project bots');
//     }
//   }
// }
// src/projects/projects.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { MedplumService } from '../oauth/medplum.service';

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);

  constructor(private readonly medplumService: MedplumService) {}

  async getProjectBots(projectId: string) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return await this.medplumService.getBots(projectId);
    } catch (error) {
      this.logger.error(`Failed to fetch bots for project ${projectId}`, error);
      throw error;
    }
  }
}
