import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @ApiProperty({ example: 'Dilnoza Yusupova', minLength: 2, description: 'Talabaning to\'liq ismi' })
  @IsString()
  @MinLength(2)
  fullName: string;

  @ApiProperty({ example: 'student@example.com', description: 'Talabaning email manzili' })
  @IsEmail()
  email: string;
}
