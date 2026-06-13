import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {Teclados} from './interfaces/teclados.interface'
import {v4 as uuid} from 'uuid'
import { CreateTecladoDto } from './dto/create-teclado.dto';
import { UpdateTecladoDto } from './dto/update-teclado.dto';

const id = uuid();

@Injectable()
export class TecladosService {

    private teclados: Teclados[] = [
        {
            id: uuid(),
            brand:'Logitech',
            model:'Logitech345'
        },
        {
            id: uuid(),
            brand:'Dragon',
            model:'Dragon Apex'
        },

        
        { 
            id: uuid(),
            brand:'Apex',
            model:'ApexG203'
        
        }
    ];

    findAll(){
        return this.teclados;
    }

    findOneById(id:string){
        const teclado = this.teclados.find( teclado => teclado.id ===id);
        
        if(!teclado){
            throw new NotFoundException (`El teclado con el id '${id}' no se encontró `);
        }
        return teclado;
    }

    create( createTecladoDto: CreateTecladoDto){

        const teclados: Teclados ={

            id: uuid(),
            ...createTecladoDto
        }

        this.teclados.push(teclados)
        return teclados;

   } 


    update( id: string, updateTecladoDto: UpdateTecladoDto){

        let TecladosDB = this.findOneById(id);

        this.teclados = this.teclados.map(teclados => {
            if(teclados.id === id){
                TecladosDB = {...TecladosDB, ...updateTecladoDto, id}
                return TecladosDB;
                }
                return teclados;
            }
        )
        return TecladosDB;
        } 

        delete (id: string){

        const teclados = this.findOneById(id);
        this.teclados = this.teclados.filter(teclado => teclado.id !== id);
    }
    }

    