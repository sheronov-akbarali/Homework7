import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateTeacherDto) {
    return this.prisma.teacher.create({ data: dto });
  }

  findAll() {
    // One-to-many: har bir teacher o'ziga tegishli course'lar bilan qaytadi
    return this.prisma.teacher.findMany({ include: { courses: true } });
  }

  async findOne(id: number) {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id },
      include: { courses: true },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher #${id} not found`);
    }

    return teacher;
  }
}
