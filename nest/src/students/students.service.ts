import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateStudentDto) {
    return this.prisma.student.create({ data: dto });
  }

  findAll() {
    // Many-to-many: har bir student o'zi yozilgan course'lar bilan qaytadi
    return this.prisma.student.findMany({
      include: { enrollments: { include: { course: true } } },
    });
  }

  async findOne(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { enrollments: { include: { course: true } } },
    });

    if (!student) {
      throw new NotFoundException(`Student #${id} not found`);
    }

    return student;
  }
}
