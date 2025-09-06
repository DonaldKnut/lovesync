import { Module } from '@nestjs/common';
import { SecurityService } from './security.service';
import { SecurityController } from './security.controller';
import { RateLimitGuard } from './guards/rate-limit.guard';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [SecurityService, RateLimitGuard, PrismaService],
  controllers: [SecurityController],
  exports: [SecurityService, RateLimitGuard],
})
export class SecurityModule {}
