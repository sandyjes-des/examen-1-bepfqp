import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {Repository, MoreThanOrEqual} from 'typeorm';

import { StudentEntity } from "../interfaces/student.entity";
import { StudentsRepository } from "./student.repository.interface";
import { Student } from "../interfaces/student.interface";

@Injectable()
export class TypeOrmStudenRepository
implements StudentsRepository{
    constructor(                                //de donde
        @InjectRepository(StudentEntity)
        private readonly repository:
        Repository<StudentEntity>
    ){}
    findAll(){
        return this.repository.find();
    }
    findById(id: number){
        return this.repository.findOneBy({id,})
    }
    findByDocument(documento: string) {
        return this.repository.findBy({documento, })
    }
    findByEnrollment(matricula: string) {
        return this.repository.findOneBy({matricula, });
    }
    findActive() {
        return this.repository.findBy({estado: 'ACTIVO',});
    }

    // Buscar por semestre
    findBySemester(semestre: number){
        return this.repository.findBy({semestre,});
    }

    // Buscar por carrera
    findByCareer(carrera: string){
        return this.repository.findBy({carrera,});
    }

    // Listar graduados
    findGraduated(){
        return this.repository.findBy({estado: 'GRADUADO',});
    }

    // Buscar por promedio igual o superior
    findByAverage(promedio: number){
        return this.repository.findBy({
            promedio: MoreThanOrEqual(promedio),
        });
    }
}