import { Module } from '@nestjs/common';
import { EstilosController } from './estilos.controller';
import { EstilosService } from './estilo.service';

@Module({
  controllers: [EstilosController],
  providers: [EstilosService],
})
export class EstilosModule {}