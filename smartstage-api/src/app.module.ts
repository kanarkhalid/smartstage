import { Module } from '@nestjs/common';
import { StagesModule } from './stages/stages.module';

@Module({
  imports: [StagesModule],
})
export class AppModule {}