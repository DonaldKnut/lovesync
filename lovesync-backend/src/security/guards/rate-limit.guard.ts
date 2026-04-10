import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { SecurityService } from '../security.service';

@Injectable()
export class RateLimitGuard implements CanActivate {
  constructor(private securityService: SecurityService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    const userId = request.user?.id || null;
    const ipAddress = request.ip || request.connection.remoteAddress;
    const endpoint = request.route?.path || request.url;
    const method = request.method;

    // Check rate limit
    const isAllowed = await this.securityService.checkRateLimit(
      userId,
      ipAddress,
      endpoint,
      method,
      100, // 100 requests per minute
      60 * 1000, // 1 minute window
    );

    if (!isAllowed) {
      throw new ForbiddenException(
        'Rate limit exceeded. Please try again later.',
      );
    }

    return true;
  }
}









