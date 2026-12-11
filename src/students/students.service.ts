import { 
    Inject,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { STUDENTS_REPOSITORY } from './repositories/student.repository.interface';
import type { StudentsRepository } from './repositories/student.repository.interface';

// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';

// import { StudentEntity } from './entities/student.entity';


@Injectable()
// export class StudentsService { 
//     constructor (
//         @InjectRepository(StudentEntity)
//         private readonly repository:
//         Repository<StudentEntity>
//     ){}
export class StudentsService{
    constructor (
        @Inject(STUDENTS_REPOSITORY)
        private readonly repository:
        StudentsRepository,
    ){}

    FindAll(){
        return this.repository.findAll();
    }
    async FindById(id:number){
        const student = await this.repository.findById(id);
        if (!student){
            throw new NotFoundException('Estudiante no encontrado',);
        }
        return student;
    }
    FindByDocument (documento:string){
        return this.repository.findByDocument(documento,);
    }

    FindActive(){
        return this.repository.findActive();
    }

    async validateEnrollment(matricula:string){
        const student = await this.repository.findByEnrollment(matricula);
        if (!student){
            throw new NotFoundException('Matricula no encontrada,');
        }
        return {
            matricula: student.matricula,
            estado: student.estado,
            valido: student.estado==='ACTIVO',
        };
    }

    // Buscar estudiantes por semestre
    FindBySemester(semestre: number){
        return this.repository.findBySemester(semestre);
    }

    // Buscar estudiantes por carrera
    FindByCareer(carrera: string){
        return this.repository.findByCareer(carrera);
    }

    // Listar estudiantes graduados
    FindGraduated(){
        return this.repository.findGraduated();
    }

    // Buscar estudiantes por promedio
    FindByAverage(promedio: number){
        return this.repository.findByAverage(promedio);
    }

    // Generar estadística académica
    async GetAcademicStatistics(){

        const students = await this.repository.findAll();

        const total = students.length;

        const activos = students.filter(
            (item) => item.estado === 'ACTIVO',
        ).length;

        const inactivos = students.filter(
            (item) => item.estado === 'INACTIVO',
        ).length;

        const graduados = students.filter(
            (item) => item.estado === 'GRADUADO',
        ).length;

        const promedioGeneral = total === 0 ? 0 :
            students.reduce(
                (suma, item) => suma + item.promedio,
                0,
            ) / total;

        return {
            total,
            activos,
            inactivos,
            graduados,
            promedioGeneral,
        };
    }
}



/*
import { 
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { Student } from './interfaces/student.interface';
import { STUDENTS } from './data/students.data';

@Injectable()
export class StudentsService {
    private readonly students:Student[]= STUDENTS;

    findAll(): Student[]{ // Retorna todos los estudiantes
        return this.students;
    }
    FindById(Id: number): Student { //Restorna un estudiante por ID
        const student = this.students.find(
            (item) => item.id === Id,
        );
        if (!student){
            throw new NotFoundException (
                'Estudiante no encontrado',
            );
        }
        return student;
    }
    FindByDocument(documento: string): Student[]{ //Busca registros de un estudiante mediante un documento
        return this.students.filter(
            (item) => item.documento === documento,
        );
    }
    FindActive(): Student[]{ //Filtra estudiantes activos 
        return this.students.filter(
            (item) => item.estado === 'ACTIVO',
        );
    }
    validateEnrollment(matricula: string){//Valida el estado de una matricula
        const student =  this.students.find(
            (item) => item.matricula === matricula,
        );
        if (!student){
            throw new NotFoundException (
                'Matricula no encontrada'
            );
        }
        return {
            matricula: student.matricula,
            estado: student.estado,
            valido: student.estado==='ACTIVO',
        };
    }
    // Buscar estudiantes por semestre
    FindBySemester(semestre: number): Student[]{
        return this.students.filter(
            (item) => item.semestre === semestre,
        );
    }

// Buscar estudiantes por carrera
    FindByCareer(carrera: string): Student[]{
        return this.students.filter(
            (item) => item.carrera === carrera,
        );
    }
    
// Listar estudiantes Graduados
    FindGraduated(): Student[]{
        return this.students.filter(
            (item) => item.estado === 'GRADUADO',
        );
    }

// Consultar estudiantes con promedio igual o superior al solicitado
    FindByAverage(promedio: number): Student[]{
        return this.students.filter(
            (item) => item.promedio >= promedio,
        );
    }

// Generar estadistica academica
    GetAcademicStatistics(){
        const total = this.students.length;

        const activos = this.students.filter(
            (item) => item.estado === 'ACTIVO',
        ).length;

        const inactivos = this.students.filter(
            (item) => item.estado === 'INACTIVO',
        ).length;

        const graduados = this.students.filter(
            (item) => item.estado === 'GRADUADO',
        ).length;

        const promedioGeneral = this.students.reduce(
            (suma, item) => suma + item.promedio,
            0,
        ) / total;

        return {
            total,
            activos,
            inactivos,
            graduados,
            promedioGeneral,
        };
    }
}
*/
