import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({
    timestamps: true,
    collection: "waitwise_users",
})

export class User {
    @Prop({
        required: true,
        trim: true,
    })
    name!: string;

    @Prop({
        required: true,
        unique: true,
        lowercase:true,
        trim: true
    })
    email!: string;

    @Prop({
        required: true,
        trim: true,
    })
    phoneNumber!: string;

    @Prop({
        required: true,
        minlength: 8,
        select: false,
    })
    password!: string;
    
    @Prop({
        required: true,
        enum: ["customer", "businessOwner"],
        default: "customer"
    })
    role!: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
