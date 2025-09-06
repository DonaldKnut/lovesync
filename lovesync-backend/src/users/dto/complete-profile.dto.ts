import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CompleteProfileDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  avatarUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(18)
  age?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  faithLevel?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  denomination?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  spiritualGoals?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  occupation?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  education?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  height?: number;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  relationshipGoals?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  dealBreakers?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  interests?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  languages?: string[];

  // Faith-specific
  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  baptismDate?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  churchMemberSince?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  favoriteBibleVerse?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  spiritualJourney?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  ministryInvolvement?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  prayerLife?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  bibleStudyFrequency?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  worshipStyle?: string[];

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  missionExperience?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  spiritualMentor?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  faithChallenges?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  testimony?: string;

  // Nigerian-specific
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  tribe?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  state?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  localGovernment?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  familyValues?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  culturalBackground?: string;
}
