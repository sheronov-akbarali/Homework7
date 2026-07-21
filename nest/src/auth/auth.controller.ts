import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Yangi foydalanuvchi ro\'yxatdan o\'tkazish' })
  @ApiResponse({ status: 201, description: 'Foydalanuvchi muvaffaqiyatli yaratildi' })
  @ApiResponse({ status: 409, description: 'Bu email allaqachon ro\'yxatdan o\'tgan' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  @ApiOperation({ summary: 'Tizimga kirish va JWT token olish' })
  @ApiResponse({ status: 200, description: 'Muvaffaqiyatli login, access_token qaytariladi' })
  @ApiResponse({ status: 401, description: 'Email yoki parol noto\'g\'ri' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
