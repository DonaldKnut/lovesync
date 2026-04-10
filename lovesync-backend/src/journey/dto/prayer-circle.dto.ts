import {
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsArray,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum PrayerCircleType {
  MARRIAGE_SEEKING = 'MARRIAGE_SEEKING',
  MINISTRY_PARTNERSHIP = 'MINISTRY_PARTNERSHIP',
  FAMILY_BUILDING = 'FAMILY_BUILDING',
  SPIRITUAL_GROWTH = 'SPIRITUAL_GROWTH',
  MISSION_WORK = 'MISSION_WORK',
  CHURCH_PLANTING = 'CHURCH_PLANTING',
  YOUTH_MENTORSHIP = 'YOUTH_MENTORSHIP',
  PRAYER_WARRIOR = 'PRAYER_WARRIOR',
}

export enum PrayerCircleStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
}

export class CreatePrayerCircleDto {
  @ApiProperty({
    description: 'Type of prayer circle',
    enum: PrayerCircleType,
    example: PrayerCircleType.MARRIAGE_SEEKING,
  })
  @IsEnum(PrayerCircleType)
  type: PrayerCircleType;

  @ApiProperty({
    description: 'Name of the prayer circle',
    example: 'God-Fearing Spouse Prayer Circle',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Description of the prayer circle',
    example: 'Praying for God to bring the right spouse into our lives',
  })
  @IsString()
  description: string;

  @ApiProperty({
    description: 'Specific prayer intention',
    example: 'Seeking a godly marriage partner who shares our values',
  })
  @IsString()
  intention: string;

  @ApiProperty({
    description: 'Duration of the prayer circle in days',
    example: 21,
    minimum: 7,
    maximum: 90,
  })
  @IsNumber()
  @Min(7)
  @Max(90)
  duration: number;

  @ApiPropertyOptional({
    description: 'Maximum number of members allowed',
    example: 15,
    minimum: 5,
    maximum: 50,
  })
  @IsOptional()
  @IsNumber()
  @Min(5)
  @Max(50)
  maxMembers?: number = 20;
}

export class JoinPrayerCircleDto {
  @ApiProperty({
    description: 'ID of the prayer circle to join',
    example: 'circle-123',
  })
  @IsString()
  circleId: string;
}

export class RecordPrayerDto {
  @ApiPropertyOptional({
    description: 'Duration of prayer in minutes',
    example: 15,
    minimum: 5,
    maximum: 120,
  })
  @IsOptional()
  @IsNumber()
  @Min(5)
  @Max(120)
  prayerMinutes?: number = 15;

  @ApiPropertyOptional({
    description: 'Prayer notes or reflection',
    example: 'Prayed for guidance and wisdom in relationships',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class PrayerCircleResponseDto {
  @ApiProperty({ description: 'Prayer circle ID' })
  id: string;

  @ApiProperty({ description: 'Type of prayer circle', enum: PrayerCircleType })
  type: PrayerCircleType;

  @ApiProperty({ description: 'Name of the prayer circle' })
  name: string;

  @ApiProperty({ description: 'Description of the prayer circle' })
  description: string;

  @ApiProperty({ description: 'Specific prayer intention' })
  intention: string;

  @ApiProperty({ description: 'Duration in days' })
  duration: number;

  @ApiProperty({ description: 'Maximum members allowed' })
  maxMembers: number;

  @ApiProperty({ description: 'Current number of members' })
  currentMembers: number;

  @ApiProperty({
    description: 'Status of the prayer circle',
    enum: PrayerCircleStatus,
  })
  status: PrayerCircleStatus;

  @ApiProperty({ description: 'Start date of the prayer circle' })
  startDate: Date;

  @ApiProperty({ description: 'End date of the prayer circle' })
  endDate: Date;

  @ApiProperty({ description: 'Whether the prayer circle is active' })
  isActive: boolean;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: Date;
}

export class UserPrayerCircleResponseDto {
  @ApiProperty({ description: 'User prayer circle ID' })
  id: string;

  @ApiProperty({ description: 'User ID' })
  userId: string;

  @ApiProperty({ description: 'Prayer circle ID' })
  circleId: string;

  @ApiProperty({ description: 'Join date' })
  joinedAt: Date;

  @ApiProperty({ description: 'Whether the user is active in the circle' })
  isActive: boolean;

  @ApiProperty({ description: 'Number of prayers recorded' })
  prayerCount: number;

  @ApiProperty({ description: 'Last prayer date' })
  lastPrayer: Date;

  @ApiProperty({
    description: 'Prayer circle details',
    type: PrayerCircleResponseDto,
  })
  circle: PrayerCircleResponseDto;
}

export class PrayerProgressDto {
  @ApiProperty({ description: 'User prayer count' })
  yourPrayers: number;

  @ApiProperty({ description: 'Total prayers in the circle' })
  circleTotal: number;

  @ApiProperty({ description: 'Required prayers for completion' })
  required: number;

  @ApiProperty({ description: 'Completion percentage' })
  completionPercentage: number;
}

export class PrayerCircleMatchDto {
  @ApiProperty({ description: 'Matched user details' })
  user: {
    id: string;
    firstName: string;
    lastName: string;
    username: string;
    avatarUrl: string;
    age: number;
    location: string;
    denomination: string;
  };

  @ApiProperty({ description: 'Compatibility score (0-100)' })
  compatibility: number;

  @ApiProperty({ description: 'AI-generated insights', type: [String] })
  insights: string[];
}
