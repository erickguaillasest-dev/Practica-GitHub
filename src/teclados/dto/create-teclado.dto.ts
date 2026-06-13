import { IsString, MinLength } from "class-validator";

export class CreateTecladoDto {

    @IsString({message: "La marca debe ser una cadena de texto valida."})
    readonly brand: string = "";

    @IsString({message:"El modelo debe ser una cadena de texto valido"})
    @MinLength(3)
    readonly model: string = "";
}