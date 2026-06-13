import { Module } from '@nestjs/common';
import { TecladosController } from './teclados.controller';
import { TecladosService } from './teclados.service';

@Module({
  controllers: [TecladosController],
  providers: [TecladosService]
})
export class TecladosModule {}
