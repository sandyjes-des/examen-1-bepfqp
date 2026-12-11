
import { Injectable } from "@nestjs/common";
import { STUDENTS } from "../data/students.data";
import { Student } from "../interfaces/student.interface";

import { StudentsRepository } from "./student.repository.interface";

@Injectable()
export class MemoryStudentRepository
    implements StudentsRepository {

    private readonly students = STUDENTS;

    async findAll(): Promise<Student[]> {
        return this.students;
    }

    async findById(id: number){
        return this.students.find(
            student => student.id === id,
        ) ?? null;
    }

    async findByDocument(documento: string){
        return this.students.filter(
            student => student.documento === documento,
        );
    }

    async findByEnrollment(matricula: string){
        return this.students.find(
            student => student.matricula === matricula,
        ) ?? null;
    }

    async findActive(){
        return this.students.filter(
            student => student.estado === 'ACTIVO',
        );
    }

    // Buscar por semestre
    async findBySemester(semestre: number){
        return this.students.filter(
            student => student.semestre === semestre,
        );
    }

    // Buscar por carrera
    async findByCareer(carrera: string){
        return this.students.filter(
            student => student.carrera === carrera,
        );
    }

    // Listar graduados
    async findGraduated(){
        return this.students.filter(
            student => student.estado === 'GRADUADO',
        );
    }

    // Buscar por promedio igual o superior
    async findByAverage(promedio: number){
        return this.students.filter(
            student => student.promedio >= promedio,
        );
    }
}
