import { Controller, Get, Post, Body, Param, Put, Delete, Query } from '@nestjs/common';
import { EstilosService } from './estilo.service';

@Controller('estilos')
export class EstilosController {
  constructor(private readonly service: EstilosService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  findAll(@Query('nome') nome?: string) {
    return this.service.findAll(nome);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}