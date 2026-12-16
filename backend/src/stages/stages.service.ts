import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.stage.findMany();
  }

  findOne(id: number) {
    return this.prisma.stage.findUnique({ where: { id } });
  }

  findByVille(ville: string) {
    return this.prisma.stage.findMany({ where: { ville } });
  }

  create(data: CreateStageDto) {
    return this.prisma.stage.create({ data });
  }

  async update(id: number, data: UpdateStageDto) {
    const existing = await this.findOne(id);
    if (!existing) return null;

    return this.prisma.stage.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    const existing = await this.findOne(id);
    if (!existing) return null;

    return this.prisma.stage.delete({ where: { id } });
  }
}
