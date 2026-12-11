
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { StudentEntity } from './interfaces/student.entity';
import { STUDENTS_REPOSITORY } from './repositories/student.repository.interface';
import { TypeOrmStudenRepository } from './repositories/typeorm-student.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([StudentEntity]),
  ],
  controllers: [StudentsController],
  providers: [StudentsService, 
    {
      provide: STUDENTS_REPOSITORY,
      useClass: TypeOrmStudenRepository,
    },
  ],
})
export class StudentsModule {}

