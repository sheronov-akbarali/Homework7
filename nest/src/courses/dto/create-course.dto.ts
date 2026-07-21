import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 'NestJS asoslari', minLength: 2, description: 'Kurs nomi' })
  @IsString()
  @MinLength(2)
  title: string;

  @ApiPropertyOptional({ example: 'Backend dasturlash bo\'yicha kirish kursi', description: 'Kurs tavsifi' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 1, description: 'Kursni olib boruvchi o\'qituvchining ID raqami' })
  @Type(() => Number)
  @IsInt()
  teacherId: number;
}
