import { Module } from '@nestjs/common';
import { FaithInteractionsController } from './faith-interactions.controller';
import { FaithInteractionsService } from './faith-interactions.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { AIService } from '../ai/ai.service';

@Module({
  controllers: [FaithInteractionsController],
  providers: [
    FaithInteractionsService,
    PrismaService,
    NotificationsService,
    AIService,
  ],
  exports: [FaithInteractionsService],
})
export class FaithInteractionsModule {}


