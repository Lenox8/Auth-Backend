import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
// import { BcryptMiddleware } from "src/middleware/bcrypt.middleware";

export type UserDocument = HydratedDocument<User>

@Schema()
export class User {

    @Prop({ required: true })
    name: string;

    @Prop({ unique: true, required: true })
    email: string;

    @Prop({ required: true })
    password: string;


}

export const UserSchema = SchemaFactory.createForClass(User); 

// UserSchema.pre("save", BcryptMiddleware)