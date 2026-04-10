import { Module } from '@nestjs/common';
import { join } from 'path';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';

import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SwipesModule } from './swipes/swipes.module';
import { MessagesModule } from './messages/messages.module';
import { FaithInteractionsModule } from './faith-interactions/faith-interactions.module';
import { JourneyModule } from './journey/journey.module';
import { AIModule } from './ai/ai.module';
import { SecurityModule } from './security/security.module';
import { EcommerceModule } from './ecommerce/ecommerce.module';
import { PrismaService } from './prisma/prisma.service';
import { AppMailerService } from './mailer/mailer.service';
import { NotificationsService } from './notifications/notifications.service';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests per minute
      },
    ]),
    MailerModule.forRoot({
      transport: {
        service: 'gmail',
        auth: {
          user: process.env.MAIL_USER,
          pass: process.env.MAIL_PASS,
        },
      },
      defaults: {
        from: '"LoveSync" <no-reply@lovesync.com>',
      },
      template: {
        dir: join(__dirname, '..', 'templates'),
        adapter: new HandlebarsAdapter(),
        options: {
          strict: true,
        },
      },
    }),
    AuthModule,
    UsersModule,
    SwipesModule,
    MessagesModule,
    FaithInteractionsModule,
    JourneyModule,
    AIModule,
    SecurityModule,
    EcommerceModule,
    NotificationsModule,
  ],
  providers: [PrismaService, AppMailerService, NotificationsService],
  exports: [AppMailerService, NotificationsService],
})
export class AppModule {}
