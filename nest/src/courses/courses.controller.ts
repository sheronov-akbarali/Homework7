import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { EnrollDto } from './dto/enroll.dto';

@ApiTags('Courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @ApiOperation({ summary: 'Yangi kurs yaratish' })
  @ApiResponse({ status: 201, description: 'Kurs muvaffaqiyatli yaratildi' })
  create(@Body() dto: CreateCourseDto) {
    return this.coursesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Barcha kurslar ro\'yxatini olish' })
  @ApiResponse({ status: 200, description: 'Kurslar ro\'yxati' })
  findAll() {
    return this.coursesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID bo\'yicha bitta kursni olish' })
  @ApiParam({ name: 'id', type: Number, description: 'Kurs ID raqami' })
  @ApiResponse({ status: 200, description: 'Kurs topildi' })
  @ApiResponse({ status: 404, description: 'Kurs topilmadi' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.findOne(id);
  }

  @Post(':id/enroll')
  @ApiOperation({ summary: 'Talabani kursga yozish' })
  @ApiParam({ name: 'id', type: Number, description: 'Kurs ID raqami' })
  @ApiResponse({ status: 201, description: 'Talaba kursga muvaffaqiyatli yozildi' })
  @ApiResponse({ status: 404, description: 'Kurs yoki talaba topilmadi' })
  enroll(@Param('id', ParseIntPipe) id: number, @Body() dto: EnrollDto) {
    return this.coursesService.enroll(id, dto.studentId);
  }

  @Delete(':id/enroll/:studentId')
  @ApiOperation({ summary: 'Talabani kursdan chiqarish' })
  @ApiParam({ name: 'id', type: Number, description: 'Kurs ID raqami' })
  @ApiParam({ name: 'studentId', type: Number, description: 'Talaba ID raqami' })
  @ApiResponse({ status: 200, description: 'Talaba kursdan muvaffaqiyatli chiqarildi' })
  @ApiResponse({ status: 404, description: 'Yozilish topilmadi' })
  unenroll(
    @Param('id', ParseIntPipe) id: number,
    @Param('studentId', ParseIntPipe) studentId: number,
  ) {
    return this.coursesService.unenroll(id, studentId);
  }
}
