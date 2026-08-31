import {
  IsString,
  IsEnum,
  IsDateString,
  IsBoolean,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';
import { EventType, RegistrationType } from '@prisma/client';

export class CreateEventDto {
  @IsString()
  title: string;

  @IsString()
  slug: string;

  @IsString()
  shortDescription: string;

  @IsString()
  description: string;

  @IsEnum(EventType)
  type: EventType;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsDateString()
  registrationDeadline: string;

  @IsEnum(RegistrationType)
  registrationType: RegistrationType;

  @IsOptional()
  @IsInt()
  @Min(2)
  minTeamSize?: number;

  @IsOptional()
  @IsInt()
  @Min(2)
  maxTeamSize?: number;

  @IsString()
  venue: string;

  @IsOptional()
  @IsString()
  posterUrl?: string;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}
