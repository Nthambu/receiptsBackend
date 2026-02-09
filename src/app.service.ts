import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
@Injectable()
export class AppService {
  constructor(private configService: ConfigService,private dataSource:DataSource) { }

  getHello(): string {
    const port = this.configService.get<number>('PORT');
    const nodeEnv = this.configService.get<string>('NODE_ENV');
    return `Hello World! Running on port ${port} in ${nodeEnv} mode.`;
  }
}
