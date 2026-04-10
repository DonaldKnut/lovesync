import { Module } from '@nestjs/common';
import { EcommerceController } from './ecommerce.controller';
import { EcommerceService } from './ecommerce.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Module({
  controllers: [EcommerceController],
  providers: [EcommerceService, PrismaService, NotificationsService],
  exports: [EcommerceService],
})
export class EcommerceModule {}









