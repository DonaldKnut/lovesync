import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Request,
  Param,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { SwipesService } from './swipes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { SwipeDto } from './dto/swipe.dto';

@ApiTags('Swipes')
@Controller('swipes')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SwipesController {
  constructor(private readonly swipesService: SwipesService) {}

  @Post()
  @ApiOperation({ summary: 'Swipe on a user' })
  @ApiResponse({ status: 200, description: 'Swipe recorded successfully' })
  async swipe(@Request() req, @Body() dto: SwipeDto) {
    return this.swipesService.swipe(req.user.id, dto);
  }

  @Get('matches')
  @ApiOperation({ summary: 'Get user matches' })
  @ApiResponse({ status: 200, description: 'Matches retrieved successfully' })
  async getMatches(@Request() req) {
    return this.swipesService.getMatches(req.user.id);
  }

  @Get('matches/:matchId')
  @ApiOperation({ summary: 'Get specific match details' })
  @ApiResponse({
    status: 200,
    description: 'Match details retrieved successfully',
  })
  async getMatch(@Request() req, @Param('matchId') matchId: string) {
    return this.swipesService.getMatch(req.user.id, matchId);
  }

  @Post('matches/:matchId/unmatch')
  @ApiOperation({ summary: 'Unmatch with a user' })
  @ApiResponse({ status: 200, description: 'Unmatched successfully' })
  async unmatch(@Request() req, @Param('matchId') matchId: string) {
    return this.swipesService.unmatch(req.user.id, matchId);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get swipe history' })
  @ApiResponse({
    status: 200,
    description: 'Swipe history retrieved successfully',
  })
  async getSwipeHistory(@Request() req) {
    return this.swipesService.getSwipeHistory(req.user.id);
  }
}


