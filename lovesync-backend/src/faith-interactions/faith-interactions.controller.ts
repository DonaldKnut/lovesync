import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { FaithInteractionsService } from './faith-interactions.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Faith Interactions')
@Controller('faith-interactions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class FaithInteractionsController {
  constructor(
    private readonly faithInteractionsService: FaithInteractionsService,
  ) {}

  @Post('prayer-partnership')
  @ApiOperation({ summary: 'Start a prayer partnership' })
  @ApiResponse({
    status: 200,
    description: 'Prayer partnership started successfully',
  })
  async startPrayerPartnership(
    @Request() req,
    @Body() body: { userBId: string; prayerTopics: string[] },
  ) {
    return this.faithInteractionsService.startPrayerPartnership(
      req.user.id,
      body.userBId,
      body.prayerTopics,
    );
  }

  @Post('faith-milestone')
  @ApiOperation({ summary: 'Complete a faith milestone' })
  @ApiResponse({
    status: 200,
    description: 'Faith milestone completed successfully',
  })
  async completeFaithMilestone(
    @Request() req,
    @Body()
    body: {
      userBId: string;
      milestoneType: string;
      title: string;
      description: string;
    },
  ) {
    return this.faithInteractionsService.completeFaithMilestone(
      req.user.id,
      body.userBId,
      body.milestoneType,
      body.title,
      body.description,
    );
  }

  @Post('spiritual-conversation')
  @ApiOperation({ summary: 'Start a spiritual conversation' })
  @ApiResponse({
    status: 200,
    description: 'Spiritual conversation started successfully',
  })
  async startSpiritualConversation(
    @Request() req,
    @Body() body: { userBId: string; topic: string },
  ) {
    return this.faithInteractionsService.startSpiritualConversation(
      req.user.id,
      body.userBId,
      body.topic,
    );
  }

  @Post('spiritual-conversation/:conversationId/complete')
  @ApiOperation({ summary: 'Complete a spiritual conversation' })
  @ApiResponse({
    status: 200,
    description: 'Spiritual conversation completed successfully',
  })
  async completeSpiritualConversation(
    @Request() req,
    @Param('conversationId') conversationId: string,
    @Body() body: { notes: string; duration: number },
  ) {
    return this.faithInteractionsService.completeSpiritualConversation(
      conversationId,
      body.notes,
      body.duration,
    );
  }

  @Get('suggestions/:userBId')
  @ApiOperation({ summary: 'Get faith interaction suggestions' })
  @ApiResponse({
    status: 200,
    description: 'Suggestions retrieved successfully',
  })
  async getFaithInteractionSuggestions(
    @Request() req,
    @Param('userBId') userBId: string,
  ) {
    return this.faithInteractionsService.getFaithInteractionSuggestions(
      req.user.id,
      userBId,
    );
  }

  @Get('history')
  @ApiOperation({ summary: 'Get faith interaction history' })
  @ApiResponse({ status: 200, description: 'History retrieved successfully' })
  async getFaithInteractionHistory(@Request() req) {
    return this.faithInteractionsService.getFaithInteractionHistory(
      req.user.id,
    );
  }

  @Get('messaging-requirements/:matchId')
  @ApiOperation({ summary: 'Get messaging requirements for a match' })
  @ApiResponse({
    status: 200,
    description: 'Requirements retrieved successfully',
  })
  async getMessagingRequirements(
    @Request() req,
    @Param('matchId') matchId: string,
  ) {
    // This would need to be implemented to get match and check requirements
    return { message: 'Messaging requirements check' };
  }
}


