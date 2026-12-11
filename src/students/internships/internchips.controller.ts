
import {
    Controller,
    Get,
    Post,
    Patch,
    Body,
    Param,
    ParseIntPipe,
} from '@nestjs/common';

import { InternshipsService } from './internships.service';

@Controller('internships')
export class InternshipsController {

    constructor(
        private internshipsService: InternshipsService,
    ){}

    // Listar solicitudes
    @Get()
    FindAll(){
        return this.internshipsService.FindAll();
    }

    // Buscar solicitudes por matricula
    @Get('student/:matricula')
    FindByEnrollment(
        @Param('matricula') matricula: string,
    ){
        return this.internshipsService.FindByEnrollment(matricula);
    }

    // Registrar solicitud
    @Post()
    Registrar(
        @Body() datos: any,
    ){
        return this.internshipsService.Registrar(datos);
    }

    // Actualizar estado
    @Patch(':id/status')
    UpdateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() datos: any,
    ){
        return this.internshipsService.UpdateStatus(
            id,
            datos.estado,
        );
    }

    // Buscar por ID
    @Get(':id')
    FindById(
        @Param('id', ParseIntPipe) id: number,
    ){
        return this.internshipsService.FindById(id);
    }

}
