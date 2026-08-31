import {
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { RegistrationType } from '@prisma/client';
import { Type } from 'class-transformer';

class TeamMemberDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsString()
  rollNo: string;

  @IsString()
  year: string;

  @IsString()
  college: string;
}

export class CreateRegistrationDto {
  @IsEnum(RegistrationType)
  registrationType: RegistrationType;

  // Primary registrant
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  // Academic
  @IsString()
  rollNo: string;

  @IsString()
  year: string;

  @IsString()
  college: string;

  // Team
  @IsOptional()
  @IsString()
  teamName?: string;

  @IsInt()
  @Min(1)
  teamSize: number;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => TeamMemberDto)
  teamMembers?: TeamMemberDto[];

  // Payment
  @IsOptional()
  @IsString()
  paymentReceiptNo?: string;

  @IsOptional()
  @IsString()
  paymentScreenshotUrl?: string;
}
