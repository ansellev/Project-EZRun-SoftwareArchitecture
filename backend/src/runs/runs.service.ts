import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateRunDto } from './dto/create-run.dto';

@Injectable()
export class RunsService {
  constructor(
    private prisma: PrismaService,
  ) {}

  async create(
    userId: string,
    dto: CreateRunDto,
  ) {
    return this.prisma.run.create({
      data: {
        user_id: userId,
        game_id: dto.game_id,
        category_id: dto.category_id,
        time_seconds: dto.time_seconds,
        video_url: dto.video_url,
      },
    });
  }

  async findAll(
  page: number,
  limit: number,
) {
  return this.prisma.run.findMany({
    skip: (page - 1) * limit,
    take: limit,

    include: {
      user: true,
      game: true,
      category: true,
    },
  });
}

async findAdminRuns(
  status?: string,
  gameId?: string,
  categoryId?: string,
) {

  return this.prisma.run.findMany({

    where: {

      ...(status && {
        status: status as any,
      }),

      ...(gameId && {
        game_id: gameId,
      }),

      ...(categoryId && {
        category_id: categoryId,
      }),

    },

    include: {

      user: true,

      game: true,

      category: true,

    },

    orderBy: {

      created_at: 'desc',

    },

  });

}

  async leaderboard(
  gameId: string,
  categoryId: string,
) {

  const runs =
    await this.prisma.run.findMany({

      where: {

        game_id: gameId,

        category_id: categoryId,

        status: 'APPROVED',

      },

      include: {

        user: true,

      },

      orderBy: {

        time_seconds: 'asc',

      },

    });

  return runs.map(run => ({

    ...run,

    formattedTime:

      this.formatDuration(

        run.time_seconds,

      ),

  }));

}

async approve(runId: string) {
  return this.prisma.run.update({
    where: {
      run_id: runId,
    },

    data: {
      status: 'APPROVED',
    },
  });
}

async reject(runId: string) {
  return this.prisma.run.update({
    where: {
      run_id: runId,
    },

    data: {
      status: 'REJECTED',
    },
  });
}

  async findOne(id: string) {
  return this.prisma.run.findUnique({
    where: {
      run_id: id,
    },

    include: {
      user: true,
      game: true,
      category: true,
    },
  });
}

  async findByUser(
  userId: string,
) {
  return this.prisma.run.findMany({
    where: {
      user_id: userId,
    },

    include: {
      game: true,
      category: true,
    },
  });
}

  async findByCategory(
  categoryId: string,
) {
  return this.prisma.run.findMany({
    where: {
      category_id: categoryId,
    },

    include: {
      user: true,
      game: true,
    },
  });
}

async getStats() {
  const totalRuns =
    await this.prisma.run.count();

  const approvedRuns =
    await this.prisma.run.count({
      where: {
        status: 'APPROVED',
      },
    });

  const pendingRuns =
    await this.prisma.run.count({
      where: {
        status: 'PENDING',
      },
    });

  const totalUsers =
    await this.prisma.user.count();

  const totalGames =
    await this.prisma.game.count();

  return {
    totalRuns,
    approvedRuns,
    pendingRuns,
    totalUsers,
    totalGames,
  };
}

async topPlayers() {
  return this.prisma.user.findMany({
    include: {
      runs: {
        where: {
          status: 'APPROVED',
        },
      },
    },
  });
}

formatDuration(
  totalSeconds: number,
) {
  const hours =
    Math.floor(totalSeconds / 3600);

  const minutes =
    Math.floor(
      (totalSeconds % 3600) / 60,
    );

  const seconds =
    totalSeconds % 60;

  return `${hours} Hour(s) ${minutes} Minute(s) ${seconds} Second(s)`;
}
}