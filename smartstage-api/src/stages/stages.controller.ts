import { Controller, Get, Param, ParseIntPipe,
    NotFoundException } from '@nestjs/common';
    import { StagesService } from './stages.service';
    @Controller('stages')
    export class StagesController {
    constructor(private readonly service: StagesService) {}
    @Get()
    findAll() {
    return this.service.findAll();
    }
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.findOne(id);
    if (!stage) throw new NotFoundException();
    return stage;
    }}