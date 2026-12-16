import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { StagesController } from './stages.controller';
import { StagesService } from './stages.service';

@Module({
  imports: [PrismaModule],
  providers: [StagesService],
  controllers: [StagesController],
})
export class StagesModule {}
