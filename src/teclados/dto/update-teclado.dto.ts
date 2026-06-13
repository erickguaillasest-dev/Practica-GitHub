import { IsOptional, IsString, IsUUID, MinLength } from "class-validator";

export class UpdateTecladoDto {

    @IsString()
    @IsUUID()
    @IsOptional()
    readonly id?: string;


    @IsString({message: "La marca debe ser una cadena de texto valida."})
    @IsOptional()
    readonly brand: string = "";

    @IsString({message:"El modelo debe ser una cadena de texto valido"})
    @IsOptional()
    @MinLength(3)
    readonly model: string = "";
}