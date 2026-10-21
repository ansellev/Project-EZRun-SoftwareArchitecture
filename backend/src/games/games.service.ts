import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

@Injectable()
export class GamesService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // =========================
  // CREATE
  // =========================

  async create(
    dto: CreateGameDto,
    imageUrl?: string,
  ) {

    return this.prisma.game.create({

      data: {

        title: dto.title,

        description: dto.description,

        image_url: imageUrl ?? null,

      },

    });

  }

  // =========================
  // FIND ALL
  // =========================

  async findAll() {

    return this.prisma.game.findMany({

      orderBy: {

        created_at: 'desc',

      },

    });

  }

  // =========================
  // FIND ONE
  // =========================

  async findOne(
    id: string,
  ) {

    const game =
      await this.prisma.game.findUnique({

        where: {

          game_id: id,

        },

      });

    if (!game) {

      throw new NotFoundException(
        'Game not found',
      );

    }

    return game;

  }

  // =========================
  // UPDATE
  // =========================

  async update(
    gameId: string,
    dto: UpdateGameDto,
    imageUrl?: string,
  ) {

    const existing =
      await this.prisma.game.findUnique({

        where: {

          game_id: gameId,

        },

      });

    if (!existing) {

      throw new NotFoundException(
        'Game not found',
      );

    }

    return this.prisma.game.update({

      where: {

        game_id: gameId,

      },

      data: {

        title: dto.title,

        description: dto.description,

        ...(imageUrl !== undefined && {
          image_url: imageUrl,
        }),

      },

    });

  }

  // =========================
  // DELETE
  // =========================

  async delete(
    gameId: string,
  ) {

    const existing =
      await this.prisma.game.findUnique({

        where: {

          game_id: gameId,

        },

      });

    if (!existing) {

      throw new NotFoundException(
        'Game not found',
      );

    }

    return this.prisma.game.delete({

      where: {

        game_id: gameId,

      },

    });

  }

  // =========================
  // SEARCH
  // =========================

  async search(
    title: string,
  ) {

    return this.prisma.game.findMany({

      where: {

        title: {

          contains: title,

        },

      },

      orderBy: {

        created_at: 'desc',

      },

    });

  }

}