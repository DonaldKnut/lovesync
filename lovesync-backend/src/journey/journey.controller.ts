import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  UseGuards,
  Request,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { JourneyService } from './journey.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  CreatePrayerCircleDto,
  JoinPrayerCircleDto,
  RecordPrayerDto,
  PrayerCircleResponseDto,
  UserPrayerCircleResponseDto,
  PrayerProgressDto,
  PrayerCircleMatchDto,
} from './dto/prayer-circle.dto';

@ApiTags('Faith Journey & Prayer Circles')
@Controller('journey')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class JourneyController {
  constructor(private readonly journeyService: JourneyService) {}

  @Get('paths')
  @ApiOperation({ summary: 'Get all available spiritual paths' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns all available spiritual paths for faith journey',
  })
  async getSpiritualPaths() {
    return this.journeyService.getSpiritualPaths();
  }

  @Post('paths/:pathId/join')
  @ApiOperation({ summary: 'Join a spiritual path' })
  @ApiParam({ name: 'pathId', description: 'ID of the spiritual path to join' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Successfully joined the spiritual path',
  })
  async joinSpiritualPath(@Request() req, @Param('pathId') pathId: string) {
    return this.journeyService.joinSpiritualPath(req.user.id, pathId);
  }

  @Get('circles')
  @ApiOperation({ summary: 'Get all available prayer circles' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns all available prayer circles',
    type: [PrayerCircleResponseDto],
  })
  async getPrayerCircles() {
    return this.journeyService.getPrayerCircles();
  }

  @Post('circles')
  @ApiOperation({ summary: 'Create a new prayer circle' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Prayer circle created successfully',
    type: PrayerCircleResponseDto,
  })
  async createPrayerCircle(
    @Request() req,
    @Body() createPrayerCircleDto: CreatePrayerCircleDto,
  ) {
    return this.journeyService.createPrayerCircle(
      req.user.id,
      createPrayerCircleDto,
    );
  }

  @Get('circles/my')
  @ApiOperation({ summary: "Get user's prayer circles" })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Returns user's prayer circles",
    type: [UserPrayerCircleResponseDto],
  })
  async getUserPrayerCircles(@Request() req) {
    return this.journeyService.getUserPrayerCircles(req.user.id);
  }

  @Post('circles/:circleId/join')
  @ApiOperation({ summary: 'Join a prayer circle' })
  @ApiParam({
    name: 'circleId',
    description: 'ID of the prayer circle to join',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Successfully joined the prayer circle',
  })
  async joinPrayerCircle(@Request() req, @Param('circleId') circleId: string) {
    return this.journeyService.joinPrayerCircle(req.user.id, circleId);
  }

  @Put('circles/:circleId/pray')
  @ApiOperation({ summary: 'Record prayer activity in a circle' })
  @ApiParam({ name: 'circleId', description: 'ID of the prayer circle' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Prayer activity recorded successfully',
    type: PrayerProgressDto,
  })
  async recordPrayer(
    @Request() req,
    @Param('circleId') circleId: string,
    @Body() recordPrayerDto: RecordPrayerDto,
  ) {
    return this.journeyService.recordPrayer(
      req.user.id,
      circleId,
      recordPrayerDto.prayerMinutes || 15,
      recordPrayerDto.notes,
    );
  }

  @Get('circles/:circleId/matches')
  @ApiOperation({ summary: 'Find potential matches in a prayer circle' })
  @ApiParam({ name: 'circleId', description: 'ID of the prayer circle' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns potential matches within the prayer circle',
    type: [PrayerCircleMatchDto],
  })
  async findCircleMatches(@Request() req, @Param('circleId') circleId: string) {
    return this.journeyService.findCircleMatches(req.user.id, circleId);
  }

  @Get('progress')
  @ApiOperation({ summary: 'Get user journey progress' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns user journey progress and statistics',
  })
  async getUserJourneyProgress(@Request() req) {
    return this.journeyService.getUserJourneyProgress(req.user.id);
  }

  @Get('matches')
  @ApiOperation({ summary: 'Get user matches from journey' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns matches from prayer circles and spiritual paths',
  })
  async getUserJourneyMatches(@Request() req) {
    return this.journeyService.getUserJourneyMatches(req.user.id);
  }
}
