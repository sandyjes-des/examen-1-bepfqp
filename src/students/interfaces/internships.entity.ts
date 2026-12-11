import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

@Entity('internship_applications')
export class InternshipApplication {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    matricula: string;

    @Column()
    empresa: string;

    @Column()
    area: string;

    @Column()
    horas: number;

    @Column()
    modalidad: string;

    @Column({ default: 'PENDIENTE' })
    estado: string;

    @CreateDateColumn()
    fechaSolicitud: Date;
}