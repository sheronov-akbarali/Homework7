import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';

@ApiTags('Teachers')
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Post()
  @ApiOperation({ summary: 'Yangi o\'qituvchi yaratish' })
  @ApiResponse({ status: 201, description: 'O\'qituvchi muvaffaqiyatli yaratildi' })
  create(@Body() dto: CreateTeacherDto) {
    return this.teachersService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Barcha o\'qituvchilar ro\'yxatini olish' })
  @ApiResponse({ status: 200, description: 'O\'qituvchilar ro\'yxati' })
  findAll() {
    return this.teachersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID bo\'yicha bitta o\'qituvchini olish' })
  @ApiParam({ name: 'id', type: Number, description: 'O\'qituvchi ID raqami' })
  @ApiResponse({ status: 200, description: 'O\'qituvchi topildi' })
  @ApiResponse({ status: 404, description: 'O\'qituvchi topilmadi' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.teachersService.findOne(id);
  }
}
