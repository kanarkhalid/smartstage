import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';
import { StagesService } from './stages.service';

@Controller('stages')
export class StagesController {
  constructor(private readonly service: StagesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) {
    return this.service.findByVille(ville);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.findOne(id);
    if (!stage) throw new NotFoundException();
    return stage;
  }

  @Post()
  create(@Body() body: CreateStageDto) {
    const required = [
      'titre',
      'entreprise',
      'ville',
      'domaine',
      'duree',
      'description',
    ] as const;

    for (const field of required) {
      if (!body?.[field] || typeof body[field] !== 'string' || !body[field].trim()) {
        throw new BadRequestException(`Le champ ${field} est obligatoire.`);
      }
    }

    return this.service.create({
      titre: body.titre.trim(),
      entreprise: body.entreprise.trim(),
      ville: body.ville.trim(),
      domaine: body.domaine.trim(),
      duree: body.duree.trim(),
      description: body.description.trim(),
    });
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateStageDto,
  ) {
    const stage = await this.service.update(id, body);
    if (!stage) throw new NotFoundException();
    return stage;
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.remove(id);
    if (!stage) throw new NotFoundException();
    return stage;
  }
}
