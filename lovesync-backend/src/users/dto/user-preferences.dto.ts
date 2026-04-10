import {
  IsString,
  IsInt,
  IsBoolean,
  IsArray,
  IsOptional,
  IsEnum,
  Min,
  Max,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export enum FaithLevel {
  NEW_BELIEVER = 'NEW_BELIEVER',
  GROWING = 'GROWING',
  MATURE = 'MATURE',
  LEADER = 'LEADER',
  MENTOR = 'MENTOR',
}

export enum WorshipStyle {
  CONTEMPORARY = 'CONTEMPORARY',
  TRADITIONAL = 'TRADITIONAL',
  CHARISMATIC = 'CHARISMATIC',
  BLENDED = 'BLENDED',
  MODERN = 'MODERN',
}

export enum MinistryType {
  YOUTH_MINISTRY = 'YOUTH_MINISTRY',
  WORSHIP_TEAM = 'WORSHIP_TEAM',
  CHILDREN_MINISTRY = 'CHILDREN_MINISTRY',
  OUTREACH = 'OUTREACH',
  SMALL_GROUPS = 'SMALL_GROUPS',
  PRAYER_TEAM = 'PRAYER_TEAM',
  ADMINISTRATION = 'ADMINISTRATION',
  NONE = 'NONE',
}

export enum RelationshipGoal {
  MARRIAGE = 'MARRIAGE',
  SERIOUS_DATING = 'SERIOUS_DATING',
  CASUAL_DATING = 'CASUAL_DATING',
  FRIENDSHIP = 'FRIENDSHIP',
  PRAYER_PARTNERSHIP = 'PRAYER_PARTNERSHIP',
}

export class AdvancedPreferencesDto {
  @ApiProperty({
    description: 'Minimum preferred age',
    minimum: 18,
    maximum: 100,
  })
  @IsInt()
  @Min(18)
  @Max(100)
  preferredAgeMin: number;

  @ApiProperty({
    description: 'Maximum preferred age',
    minimum: 18,
    maximum: 100,
  })
  @IsInt()
  @Min(18)
  @Max(100)
  preferredAgeMax: number;

  @ApiProperty({ description: 'Preferred gender for matches' })
  @IsString()
  preferredGender: string;

  @ApiProperty({ description: 'Preferred faith level', enum: FaithLevel })
  @IsEnum(FaithLevel)
  preferredFaith: FaithLevel;

  @ApiProperty({
    description: 'Location radius in kilometers',
    minimum: 1,
    maximum: 500,
  })
  @IsInt()
  @Min(1)
  @Max(500)
  locationRadiusKm: number;

  @ApiProperty({ description: 'Prioritize prayer-based connections first' })
  @IsBoolean()
  prayerFirst: boolean;

  @ApiProperty({ type: [String], description: 'Preferred denominations' })
  @IsArray()
  @IsString({ each: true })
  preferredDenomination: string[];

  @ApiProperty({ type: [String], description: 'Preferred education levels' })
  @IsArray()
  @IsString({ each: true })
  preferredEducation: string[];

  @ApiProperty({
    required: false,
    description: 'Minimum preferred height in cm',
  })
  @IsOptional()
  @IsInt()
  @Min(120)
  @Max(250)
  preferredHeightMin?: number;

  @ApiProperty({
    required: false,
    description: 'Maximum preferred height in cm',
  })
  @IsOptional()
  @IsInt()
  @Min(120)
  @Max(250)
  preferredHeightMax?: number;

  @ApiProperty({ type: [String], description: 'Preferred occupations' })
  @IsArray()
  @IsString({ each: true })
  preferredOccupation: string[];

  @ApiProperty({ type: [String], description: 'Deal breaker qualities' })
  @IsArray()
  @IsString({ each: true })
  dealBreakers: string[];

  @ApiProperty({
    type: [String],
    description: 'Must-have values and qualities',
  })
  @IsArray()
  @IsString({ each: true })
  mustHaveValues: string[];

  @ApiProperty({ description: 'Open to long-distance relationships' })
  @IsBoolean()
  openToLongDistance: boolean;

  @ApiProperty({ description: 'Open to different denominations' })
  @IsBoolean()
  openToDifferentDenomination: boolean;

  // Enhanced Faith-based Preferences
  @ApiProperty({ description: 'Require prayer partnership before messaging' })
  @IsBoolean()
  requirePrayerPartnership: boolean;

  @ApiProperty({ description: 'Require regular church attendance' })
  @IsBoolean()
  requireChurchAttendance: boolean;

  @ApiProperty({ description: 'Require Bible study involvement' })
  @IsBoolean()
  requireBibleStudy: boolean;

  @ApiProperty({ description: 'Require mentorship involvement' })
  @IsBoolean()
  requireMentorship: boolean;

  @ApiProperty({
    type: [String],
    enum: WorshipStyle,
    description: 'Preferred worship styles',
  })
  @IsArray()
  @IsEnum(WorshipStyle, { each: true })
  preferredWorshipStyle: WorshipStyle[];

  @ApiProperty({
    type: [String],
    enum: MinistryType,
    description: 'Preferred ministry involvement',
  })
  @IsArray()
  @IsEnum(MinistryType, { each: true })
  preferredMinistryInvolvement: MinistryType[];

  @ApiProperty({ description: 'Require spiritual maturity' })
  @IsBoolean()
  requireSpiritualMaturity: boolean;

  // New Professional Matching Preferences
  @ApiProperty({
    description: 'Minimum compatibility score required for matches',
    minimum: 0,
    maximum: 100,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  minCompatibilityScore?: number;

  @ApiProperty({ description: 'Require verified profiles only' })
  @IsBoolean()
  requireVerifiedProfiles: boolean;

  @ApiProperty({ description: 'Require complete profiles only' })
  @IsBoolean()
  requireCompleteProfiles: boolean;

  @ApiProperty({
    description: 'Prefer users with similar spiritual journey length',
  })
  @IsBoolean()
  preferSimilarJourneyLength: boolean;

  @ApiProperty({ description: 'Require shared core values alignment' })
  @IsBoolean()
  requireValuesAlignment: boolean;

  @ApiProperty({
    type: [String],
    description: 'Specific spiritual goals to share',
  })
  @IsArray()
  @IsString({ each: true })
  sharedSpiritualGoals: string[];

  @ApiProperty({
    type: [String],
    enum: RelationshipGoal,
    description: 'Relationship goals',
  })
  @IsArray()
  @IsEnum(RelationshipGoal, { each: true })
  relationshipGoals: RelationshipGoal[];

  @ApiProperty({ description: 'Require mutual church attendance' })
  @IsBoolean()
  requireMutualChurch: boolean;

  @ApiProperty({ description: 'Prefer users with similar family values' })
  @IsBoolean()
  preferSimilarFamilyValues: boolean;

  @ApiProperty({ description: 'Require financial responsibility' })
  @IsBoolean()
  requireFinancialResponsibility: boolean;

  @ApiProperty({ description: 'Prefer users with similar life stage' })
  @IsBoolean()
  preferSimilarLifeStage: boolean;
}

// Legacy DTO for backward compatibility
export class UserPreferencesDto extends AdvancedPreferencesDto {}
