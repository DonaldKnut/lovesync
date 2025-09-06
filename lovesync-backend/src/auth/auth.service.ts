import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AppMailerService } from '../mailer/mailer.service'; // ✅ YOUR custom mailer
import { randomUUID } from 'crypto';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './{dto}/register.dto';
import { LoginDto } from './{dto}/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private mailer: AppMailerService, // ✅ correct injection
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const emailExists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (emailExists) throw new BadRequestException('Email already in use');

    const usernameExists = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (usernameExists) throw new BadRequestException('Username already taken');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const verificationToken = randomUUID();

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        username: dto.username,
        password: hashedPassword,
        verificationToken,
      },
    });

    await this.mailer.sendVerificationEmail(
      user.email,
      user.username,
      verificationToken,
    );
    // Optional: You could also create an in-app notification for verification prompt

    return {
      message:
        'Registration successful. Check your email to verify your account.',
    };
  }

  async verifyEmail(token: string) {
    const user = await this.prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) throw new BadRequestException('Invalid or expired token');

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        verificationToken: null,
      },
    });
    try {
      await this.mailer.sendWelcomeEmail(user.email, user.username);
    } catch (_) {}

    return { message: 'Email verified. You can now log in.' };
  }

  async resendVerification(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new BadRequestException('User not found');
    if (user.emailVerified)
      throw new BadRequestException('Email already verified');

    const verificationToken = randomUUID();
    await this.prisma.user.update({
      where: { id: user.id },
      data: { verificationToken },
    });

    await this.mailer.sendVerificationEmail(
      user.email,
      user.username,
      verificationToken,
    );

    return { message: 'Verification email resent.' };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid credentials');

    if (!user.emailVerified)
      throw new UnauthorizedException('Please verify your email to continue');

    const payload = { sub: user.id, email: user.email };
    const token = this.jwt.sign(payload);

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        emailVerified: user.emailVerified,
        isProfileComplete: user.isProfileComplete,
      },
    };
  }
}
