import { Controller, Get, Param, ParseIntPipe, Post, Body, Patch, Delete, ParseUUIDPipe, ValidationPipe, UsePipes } from '@nestjs/common';
import { TecladosService } from './teclados.service';
import { CreateTecladoDto } from './dto/create-teclado.dto';
import { create } from 'domain';
import { UpdateTecladoDto } from './dto/update-teclado.dto';


@Controller('teclados')
export class TecladosController {

    constructor(
        private  readonly tecladosService: TecladosService
    ){}

    
    @Get ()
    getCallTeclados(){
        return this.tecladosService.findAll();
    }

    @Get(':id')
    getTecladosByID(@Param('id', ParseUUIDPipe) id:string){
        console.log({id})
        return this.tecladosService.findOneById(id);
    }

    @Post()
    @UsePipes(ValidationPipe)
    createTeclado(@Body() createTecladoDto: CreateTecladoDto){
        return this.tecladosService.create(createTecladoDto);
    };
    

    @Patch(':id')
    updateTeclado(@Body() updateTecladoDto: UpdateTecladoDto, @Param('id',ParseUUIDPipe) id: string){
        return this.tecladosService.update(id,updateTecladoDto);
    }


    @Delete(':id')
    deleteTeclado(@Param('id',ParseUUIDPipe) id: string){
        return this.tecladosService.delete(id)
    };

    }
    


