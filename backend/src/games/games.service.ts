import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

@Injectable()
export class GamesService {
  constructor(
    private prisma: PrismaService,
  ) {}

  async create(dto: CreateGameDto) {
    return this.prisma.game.create({
      data: {
        title: dto.title,
        description: dto.description,
      },
    });
  }

  async findAll() {
    return this.prisma.game.findMany({
      orderBy: {
        created_at: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.game.findUnique({
      where: {
        game_id: id,
      },
    });
  }

  async update(
  gameId: string,
  dto: UpdateGameDto,
) {
  return this.prisma.game.update({
    where: {
      game_id: gameId,
    },
    data: dto,
  });
}

async delete(gameId: string) {
  return this.prisma.game.delete({
    where: {
      game_id: gameId,
    },
  });
}

async search(title: string) {
  return this.prisma.game.findMany({
    where: {
      title: {
        contains: title,
      },
    },
  });
}
}