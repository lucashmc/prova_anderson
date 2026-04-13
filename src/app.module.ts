import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FilmesModule } from './filmes/filmes.module';
import { SequelizeConfigService } from './sequelize.config/sequelize.config.service';
import { EstilosModule } from './estilo/estilos.module';
import { EstilosService } from './estilo/estilo.service';

@Module({
  imports: [FilmesModule, EstilosModule],
  controllers: [AppController],
  providers: [AppService, SequelizeConfigService, EstilosService],
})
export class AppModule {}
