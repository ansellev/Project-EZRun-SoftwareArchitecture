import {
  Injectable,
  ConflictException,
} from '@nestjs/common';

import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {

    const existingUser =
      await this.prisma.user.findFirst({
        where: {
          OR: [
            { email: dto.email },
            { username: dto.username },
          ],
        },
      });

    if (existingUser) {
      throw new ConflictException(
        'User already exists',
      );
    }

    const hashedPassword =
      await bcrypt.hash(dto.password, 10);

    const user =
      await this.prisma.user.create({
        data: {
          username: dto.username,
          email: dto.email,
          country: dto.country,
          password_hash: hashedPassword,
        },
      });

    return {
      message: 'User registered',
      userId: user.user_id,
    };
  }

  async login(dto: LoginDto) {

  const user = await this.prisma.user.findUnique({
    where: {
      email: dto.email,
    },
  });

  if (!user) {
    throw new UnauthorizedException(
      'Invalid credentials',
    );
  }

  const isPasswordValid =
    await bcrypt.compare(
      dto.password,
      user.password_hash,
    );

  if (!isPasswordValid) {
    throw new UnauthorizedException(
      'Invalid credentials',
    );
  }

  const payload = {
  sub: user.user_id,
  userId: user.user_id,
  username: user.username,
  email: user.email,
  role: user.role,
};

  return {
    access_token:
      await this.jwtService.signAsync(payload),
    };
  }
}