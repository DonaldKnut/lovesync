import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { SecurityService } from './security.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Security')
@Controller('security')
export class SecurityController {
  constructor(private readonly securityService: SecurityService) {}

  @Get('events')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user security events' })
  @ApiResponse({
    status: 200,
    description: 'Security events retrieved successfully',
  })
  async getUserSecurityEvents(@Request() req) {
    return this.securityService.getUserSecurityEvents(req.user.id);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get security statistics (admin only)' })
  @ApiResponse({
    status: 200,
    description: 'Security statistics retrieved successfully',
  })
  async getSecurityStats() {
    return this.securityService.getSecurityStats();
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout and invalidate session' })
  @ApiResponse({
    status: 200,
    description: 'Logged out successfully',
  })
  async logout(@Request() req, @Body() body: { sessionToken: string }) {
    await this.securityService.invalidateSession(body.sessionToken);
    return { message: 'Logged out successfully' };
  }
}









