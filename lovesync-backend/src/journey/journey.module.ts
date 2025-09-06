import { Module } from '@nestjs/common';
import { JourneyController } from './journey.controller';
import { JourneyService } from './journey.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { AIService } from '../ai/ai.service';

@Module({
  controllers: [JourneyController],
  providers: [JourneyService, PrismaService, NotificationsService, AIService],
  exports: [JourneyService],
})
export class JourneyModule {}








