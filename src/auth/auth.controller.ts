import { Body, Controller, Post } from '@nestjs/common';
import { AuthDto } from './dto/auth.user.dto';

@Controller('auth')
export class AuthController {

    @Post('login')
    login(@Body() authDto: AuthDto){
        
    }
}
