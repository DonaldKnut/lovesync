import {
  IsString,
  IsBoolean,
  IsArray,
  IsOptional,
  IsInt,
} from 'class-validator';

export class CompleteProfileDto {
  @IsString()
  bio: string;

  @IsString()
  faithLevel: string;

  @IsString()
  denomination: string;

  @IsArray()
  spiritualGoals: string[];

  @IsBoolean()
  isMentor: boolean;

  @IsInt()
  age: number;

  @IsString()
  gender: string;

  @IsString()
  location: string;

  @IsOptional()
  avatarUrl?: string;
}
