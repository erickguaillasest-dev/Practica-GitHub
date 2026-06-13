import { Test, TestingModule } from '@nestjs/testing';
import { TecladosController } from './teclados.controller';

describe('TecladosController', () => {
  let controller: TecladosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TecladosController],
    }).compile();

    controller = module.get<TecladosController>(TecladosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
