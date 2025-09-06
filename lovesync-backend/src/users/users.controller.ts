import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  CompleteProfileDto,
  UpdateProfileDto,
  UserPreferencesDto,
  DiscoveryFiltersDto,
  ReportUserDto,
  BlockUserDto,
} from './dto';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully' })
  async getProfile(@Request() req) {
    return this.usersService.getProfile(req.user.id);
  }

  @Put('profile')
  @ApiOperation({ summary: 'Update user profile' })
  @ApiResponse({ status: 200, description: 'Profile updated successfully' })
  async updateProfile(@Request() req, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user.id, dto);
  }

  @Post('profile/complete')
  @ApiOperation({ summary: 'Complete user profile' })
  @ApiResponse({ status: 200, description: 'Profile completed successfully' })
  async completeProfile(@Request() req, @Body() dto: CompleteProfileDto) {
    return this.usersService.completeProfile(req.user.id, dto);
  }

  @Get('preferences')
  @ApiOperation({ summary: 'Get user preferences' })
  @ApiResponse({
    status: 200,
    description: 'Preferences retrieved successfully',
  })
  async getPreferences(@Request() req) {
    return this.usersService.getPreferences(req.user.id);
  }

  @Put('preferences')
  @ApiOperation({ summary: 'Update user preferences' })
  @ApiResponse({ status: 200, description: 'Preferences updated successfully' })
  async updatePreferences(@Request() req, @Body() dto: UserPreferencesDto) {
    return this.usersService.updatePreferences(req.user.id, dto);
  }

  @Get('discovery')
  @ApiOperation({ summary: 'Get discovery queue' })
  @ApiResponse({
    status: 200,
    description: 'Discovery queue retrieved successfully',
  })
  async getDiscovery(@Request() req, @Query() filters: DiscoveryFiltersDto) {
    return this.usersService.getDiscovery(req.user.id, filters);
  }

  @Get('discovery/:userId')
  @ApiOperation({ summary: 'Get specific user for discovery' })
  @ApiResponse({ status: 200, description: 'User retrieved successfully' })
  async getUserForDiscovery(@Request() req, @Param('userId') userId: string) {
    return this.usersService.getUserForDiscovery(req.user.id, userId);
  }

  @Post('photos')
  @ApiOperation({ summary: 'Upload profile photo' })
  @ApiResponse({ status: 200, description: 'Photo uploaded successfully' })
  @UseInterceptors(FileInterceptor('photo'))
  async uploadPhoto(
    @Request() req,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { caption?: string; isPrimary?: boolean },
  ) {
    return this.usersService.uploadPhoto(req.user.id, file, body);
  }

  @Delete('photos/:photoId')
  @ApiOperation({ summary: 'Delete profile photo' })
  @ApiResponse({ status: 200, description: 'Photo deleted successfully' })
  async deletePhoto(@Request() req, @Param('photoId') photoId: string) {
    return this.usersService.deletePhoto(req.user.id, photoId);
  }

  @Put('photos/:photoId/primary')
  @ApiOperation({ summary: 'Set photo as primary' })
  @ApiResponse({
    status: 200,
    description: 'Primary photo updated successfully',
  })
  async setPrimaryPhoto(@Request() req, @Param('photoId') photoId: string) {
    return this.usersService.setPrimaryPhoto(req.user.id, photoId);
  }

  @Post('report')
  @ApiOperation({ summary: 'Report a user' })
  @ApiResponse({ status: 200, description: 'User reported successfully' })
  async reportUser(@Request() req, @Body() dto: ReportUserDto) {
    return this.usersService.reportUser(req.user.id, dto);
  }

  @Post('block')
  @ApiOperation({ summary: 'Block a user' })
  @ApiResponse({ status: 200, description: 'User blocked successfully' })
  async blockUser(@Request() req, @Body() dto: BlockUserDto) {
    return this.usersService.blockUser(req.user.id, dto);
  }

  @Delete('block/:userId')
  @ApiOperation({ summary: 'Unblock a user' })
  @ApiResponse({ status: 200, description: 'User unblocked successfully' })
  async unblockUser(@Request() req, @Param('userId') userId: string) {
    return this.usersService.unblockUser(req.user.id, userId);
  }

  @Get('blocks')
  @ApiOperation({ summary: 'Get blocked users' })
  @ApiResponse({
    status: 200,
    description: 'Blocked users retrieved successfully',
  })
  async getBlockedUsers(@Request() req) {
    return this.usersService.getBlockedUsers(req.user.id);
  }

  @Post('verify')
  @ApiOperation({ summary: 'Request profile verification' })
  @ApiResponse({
    status: 200,
    description: 'Verification requested successfully',
  })
  async requestVerification(@Request() req) {
    return this.usersService.requestVerification(req.user.id);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get user statistics' })
  @ApiResponse({
    status: 200,
    description: 'Statistics retrieved successfully',
  })
  async getUserStats(@Request() req) {
    return this.usersService.getUserStats(req.user.id);
  }
}


