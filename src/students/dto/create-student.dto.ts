// parametrisar datos ayuda a evitar un injectable
import {
    IsString,
    IsNotEmpty,
    IsInt,
    IsNumber,
    IsIn,
    Min,
    Max,
    MaxLength,

} from 'class-validator';
import { StringMap } from 'ts-jest';

export class CreateStudentDto{
    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    matricula: String;

    @IsString()
    @IsNotEmpty()   
    @MaxLength(30)
    documento: String; 

    @IsString()
    @IsNotEmpty()   
    @MaxLength(100)
    nombres: String;

    @IsString()
    @IsNotEmpty()   
    @MaxLength(100)
    apellidos: String;

    @IsString()
    @IsNotEmpty()   
    @MaxLength(150)
    carrera: String;

    @IsNumber()
    @Min(1)   
    @Max(10)
    semestre: number;

    @IsNumber()
    @Min(0)   
    @Max(100)
    promedio: number;

    @IsIn(['ACTIVO', 'INACTIVO', 'GRADUADO'])
    estado: 'ACTIVO' | 'INACTIVO' | 'GRADUADO';
}