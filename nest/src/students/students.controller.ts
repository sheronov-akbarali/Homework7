import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';

@ApiTags('Students')
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @ApiOperation({ summary: 'Yangi talaba yaratish' })
  @ApiResponse({ status: 201, description: 'Talaba muvaffaqiyatli yaratildi' })
  create(@Body() dto: CreateStudentDto) {
    return this.studentsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Barcha talabalar ro\'yxatini olish' })
  @ApiResponse({ status: 200, description: 'Talabalar ro\'yxati' })
  findAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID bo\'yicha bitta talabani olish' })
  @ApiParam({ name: 'id', type: Number, description: 'Talaba ID raqami' })
  @ApiResponse({ status: 200, description: 'Talaba topildi' })
  @ApiResponse({ status: 404, description: 'Talaba topilmadi' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }
}
