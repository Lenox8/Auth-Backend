import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { AuthDto } from './dto/auth.user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from 'src/Schemas/user.schema';
import { Model } from 'mongoose';


@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>
    ){

    }

    async validateUser(authDto: AuthDto){
        const { email } = authDto
        
        const userExists = await this.userModel.findOne({ email }).exec()

        if (!userExists) throw new HttpException('User not found', HttpStatus.NOT_FOUND)
            return userExists
        
        
    }

}
