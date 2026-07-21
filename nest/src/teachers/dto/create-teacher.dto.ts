import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateTeacherDto {
  @ApiProperty({ example: 'Aziz Karimov', minLength: 2, description: 'O\'qituvchining to\'liq ismi' })
  @IsString()
  @MinLength(2)
  fullName: string;

  @ApiProperty({ example: 'teacher@example.com', description: 'O\'qituvchining email manzili' })
  @IsEmail()
  email: string;
}
