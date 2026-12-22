import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  //register a new user
  async create(createUserDto: CreateUserDto) {
    const {
      confirmPassword,
      password,
      ...userDetails
    } = createUserDto;

    if (password!== confirmPassword) {
      throw new BadRequestException(
        "Passwords do not match",
      );
    }

    const existingUser = await this.userModel.findOne({
      email: userDetails.email.toLowerCase(),
    });
    if (existingUser) {
      throw new ConflictException(
        "An account with this email already exists",
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new this.userModel({
      ...userDetails,
      email: userDetails.email.toLowerCase(),
      password: hashedPassword,
    });
    await newUser.save();

    const userObject = newUser.toObject();
    const { password: storedPassword, ...safeUser } = userObject;

    return{
      message: "Account registered successfully",
      user: safeUser
    };
  }

  async findAll() {
    return this.userModel.find().select("-password");
  }

  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid user ID");
    }

    const user = await this.userModel
    .findById(id)
    .select("-password");

    if (!user) {
      throw new NotFoundException("User not found");
    }

    return user;
  }


  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
