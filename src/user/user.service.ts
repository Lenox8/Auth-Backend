import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/Schemas/user.schema';
import { CreateUserDto } from './dto/user.dto';
import { updateUserDto } from './dto/update.user.dto';

@Injectable()
export class UserService {
   constructor(
    @InjectModel(User.name) private userModel: Model<User>){}

    createUser(createUserDto: CreateUserDto){
        const newUser = new this.userModel(createUserDto)
        return newUser.save() 
    }

    getAllUsers(){
        return this.userModel.find()
    }

    getUserById(id: number){
        return this.userModel.findById(id)
    }

    deleteUserById(id: number){
        return this.userModel.findByIdAndDelete(id)
    }


    updateUserInfo(id: number, updateUserDto: updateUserDto){
        return this.userModel.findByIdAndUpdate(id, updateUserDto);
    }
}
