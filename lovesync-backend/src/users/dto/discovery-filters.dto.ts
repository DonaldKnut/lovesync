import { IsOptional, IsInt, IsString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DiscoveryFiltersDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  ageMin?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  ageMax?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  denomination?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  faithLevel?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  maxDistance?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  onlineOnly?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  verifiedOnly?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  mentorsOnly?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  sortBy?: 'distance' | 'age' | 'faithLevel' | 'lastActive' | 'compatibility';
}


