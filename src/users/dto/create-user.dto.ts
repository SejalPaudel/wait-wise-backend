import{
    IsEmail,
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    Matches,
    MinLength,
} from 'class-validator';

export class CreateUserDto {

    @IsString()
    @IsNotEmpty({
        message: "Full name is required"
    })
    name!:string;

    @IsEmail({}, {
        message: "Please enter a valid email address"
    })
    email!:string;

    @IsString()
    @IsNotEmpty({
        message: "Phone Number is required"
    })
    @Matches(/^[0-9+\-\s()]{7,20}$/, {
        message: "Please enter a valid phone number"
    })
    phoneNumber!: string;

    @IsString()
    @MinLength(8,{
        message: "Password must contain at least 8 characters"
    })
    password!: string;

    @IsString()
    @IsNotEmpty()
    confirmPassword!: string;

    @IsOptional()
    @IsEnum(["customer", "businessOwner"], {
        message: "Role must be customer or businessOwner"
    })
    role?: string;
}
