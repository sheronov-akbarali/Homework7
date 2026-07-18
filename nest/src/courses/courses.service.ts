import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCourseDto) {
    return this.prisma.course.create({ data: dto });
  }

  findAll() {
    // One-to-many (teacher) + many-to-many (students orqali enrollments) birga qaytadi
    return this.prisma.course.findMany({
      include: {
        teacher: true,
        enrollments: { include: { student: true } },
      },
    });
  }

  async findOne(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        teacher: true,
        enrollments: { include: { student: true } },
      },
    });

    if (!course) {
      throw new NotFoundException(`Course #${id} not found`);
    }

    return course;
  }

  async enroll(courseId: number, studentId: number) {
    await this.ensureCourseAndStudentExist(courseId, studentId);

    const existing = await this.prisma.enrollment.findUnique({
      where: { studentId_courseId: { studentId, courseId } },
    });

    if (existing) {
      throw new ConflictException('Student is already enrolled in this course');
    }

    return this.prisma.enrollment.create({
      data: { courseId, studentId },
      include: { student: true, course: true },
    });
  }

  async unenroll(courseId: number, studentId: number) {
    const existing = await this.prisma.enrollment.findUnique({
      where: { studentId_courseId: { studentId, courseId } },
    });

    if (!existing) {
      throw new NotFoundException('Student is not enrolled in this course');
    }

    return this.prisma.enrollment.delete({
      where: { studentId_courseId: { studentId, courseId } },
    });
  }

  private async ensureCourseAndStudentExist(
    courseId: number,
    studentId: number,
  ) {
    const [course, student] = await Promise.all([
      this.prisma.course.findUnique({ where: { id: courseId } }),
      this.prisma.student.findUnique({ where: { id: studentId } }),
    ]);

    if (!course) {
      throw new NotFoundException(`Course #${courseId} not found`);
    }

    if (!student) {
      throw new NotFoundException(`Student #${studentId} not found`);
    }
  }
}
