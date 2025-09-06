import { IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum SwipeType {
  LIKE = 'LIKE',
  PASS = 'PASS',
  SUPER_LIKE = 'SUPER_LIKE',
  PRAYER_REQUEST = 'PRAYER_REQUEST',
}

export class SwipeDto {
  @ApiProperty()
  @IsString()
  swipedUserId: string;

  @ApiProperty({ enum: SwipeType })
  @IsEnum(SwipeType)
  swipeType: SwipeType;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  message?: string;
}


