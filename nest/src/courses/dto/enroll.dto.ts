import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

export class EnrollDto {
  @ApiProperty({ example: 1, description: 'Kursga yoziladigan talabaning ID raqami' })
  @Type(() => Number)
  @IsInt()
  studentId: number;
}
