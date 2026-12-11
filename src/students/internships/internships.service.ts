
import {
    Injectable,
    NotFoundException,
    BadRequestException,
    ConflictException,
} from '@nestjs/common';

import { Internship } from '../interfaces/internships.interface';
import { INTERNSHIPS } from '../data/internships.data';


@Injectable()
export class InternshipsService {

    private readonly internships: Internship[] = INTERNSHIPS;

    // Listar todas las solicitudes
    FindAll(): Internship[]{
        return this.internships;
    }

    // Buscar solicitud por ID
    FindById(id: number): Internship{
        const solicitud = this.internships.find(
            (item) => item.id === id,
        );

        if (!solicitud){
            throw new NotFoundException(
                'Solicitud no encontrada',
            );
        }

        return solicitud;
    }

    // Buscar solicitudes por matricula
    FindByEnrollment(matricula: string): Internship[]{
        return this.internships.filter(
            (item) => item.matricula === matricula,
        );
    }

    // Registrar solicitud de pasantia
    Registrar(datos: Internship){

        // Buscar estudiante por matricula
        const student = this.internships.find(
            (item) => item.matricula === datos.matricula,
        );

        if (!student){
            throw new NotFoundException(
                'Matricula no encontrada',
            );
        }

        // Verificar estado 
        if (student.estado !== 'RECHAZADA'){
            throw new BadRequestException(
                'El estudiante no esta aprobado',
            );
        }


        // Verificar horas
        if (datos.horas < 120 || datos.horas > 480){
            throw new BadRequestException(
                'Las horas deben estar entre 120 y 480',
            );
        }

        // Verificar empresa y area
        if (
            !datos.empresa ||
            datos.empresa.trim() === '' ||
            !datos.area ||
            datos.area.trim() === ''
        ){
            throw new BadRequestException(
                'Empresa y area son obligatorias',
            );
        }

        // Verificar modalidad
        if (
            datos.modalidad !== 'PRESENCIAL' &&
            datos.modalidad !== 'REMOTA' &&
            datos.modalidad !== 'HIBRIDA'
        ){
            throw new BadRequestException(
                'Modalidad no valida',
            );
        }

        // Verificar solicitudes anteriores
        const repetida = this.internships.find(
            (item) =>
                item.matricula === datos.matricula &&
                (item.estado === 'PENDIENTE' ||
                item.estado === 'APROBADA'),
        );

        if (repetida){
            throw new ConflictException(
                'El estudiante ya tiene una solicitud pendiente o aprobada',
            );
        }

        // Crear nueva solicitud
        const nuevaSolicitud: Internship = {
            id: this.internships.length + 1,
            matricula: datos.matricula,
            empresa: datos.empresa,
            area: datos.area,
            horas: datos.horas,
            modalidad: datos.modalidad,
            estado: 'PENDIENTE',
            fechaSolicitud: new Date(),
        };

        this.internships.push(nuevaSolicitud);

        return nuevaSolicitud;
    }

    // Actualizar estado de solicitud
    UpdateStatus(id: number, estado: string){

        const solicitud = this.FindById(id);

        // Verificar que este pendiente
        if (solicitud.estado !== 'PENDIENTE'){
            throw new ConflictException(
                'La solicitud ya fue procesada',
            );
        }

        // Verificar nuevo estado
        if (
            estado !== 'APROBADA' &&
            estado !== 'RECHAZADA'
        ){
            throw new BadRequestException(
                'Estado no valido',
            );
        }

        solicitud.estado = estado;

        return solicitud;
    }

}

