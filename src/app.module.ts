import { Module } from '@nestjs/common';
import { TecladosModule } from './teclados/teclados.module';
import { TecladosService } from './teclados/teclados.service';

@Module({
  imports: [TecladosModule],
  controllers: [],
  providers: [TecladosService],
})
export class AppModule {}
