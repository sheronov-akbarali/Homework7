import { Type } from 'class-transformer';
import { IsInt } from 'class-validator';

export class EnrollDto {
  @Type(() => Number)
  @IsInt()
  studentId: number;
}
