import {Student } from "../interfaces/student.interface";

export const STUDENTS_REPOSITORY =
Symbol('STUDENT_REPOSITORY');

export interface StudentsRepository {
    findAll() : Promise<Student[]>;

    findById(id:number):
    Promise<Student | null>;

    findByDocument(document:string):
    Promise<Student[]>;

    findByEnrollment(matricula:string):
    Promise<Student | null >;

    findActive(): Promise<Student[]>;
    
    // Buscar estudiantes por semestre
    findBySemester(semestre: number):
    Promise<Student[]>;

    // Buscar estudiantes por carrera
    findByCareer(carrera: string):
    Promise<Student[]>;

    // Listar estudiantes graduados
    findGraduated(): Promise<Student[]>;

    // Buscar estudiantes por promedio
    findByAverage(promedio: number):
    Promise<Student[]>;
}