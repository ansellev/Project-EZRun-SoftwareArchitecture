import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {

  constructor(
    private prisma: PrismaService,
  ) {}

  async findAll() {

    return this.prisma.user.findMany({

      orderBy: {

        username: 'asc',

      },

    });

  }

  async getProfile(userId: string) {

    const user = await this.prisma.user.findUnique({

      where: {

        user_id: userId,

      },

      select: {

        user_id: true,

        username: true,

        email: true,

        country: true,

        role: true,

        created_at: true,

      },

    });

    if (!user) {

      return null;

    }

    const totalRuns = await this.prisma.run.count({

      where: {

        user_id: userId,

      },

    });

    const approvedRuns = await this.prisma.run.count({

      where: {

        user_id: userId,

        status: 'APPROVED',

      },

    });

    const pendingRuns = await this.prisma.run.count({

      where: {

        user_id: userId,

        status: 'PENDING',

      },

    });

    const rejectedRuns = await this.prisma.run.count({

      where: {

        user_id: userId,

        status: 'REJECTED',

      },

    });

    const totalComments = await this.prisma.comment.count({

      where: {

        user_id: userId,

      },

    });

    const bestRun = await this.prisma.run.findFirst({

      where: {

        user_id: userId,

        status: 'APPROVED',

      },

      orderBy: {

        time_seconds: 'asc',

      },

      include: {

        game: true,

        category: true,

      },

    });

    const history = await this.prisma.run.findMany({

      where: {

        user_id: userId,

      },

      include: {

        game: true,

        category: true,

      },

      orderBy: {

        created_at: 'desc',

      },

    });

    return {

      user,

      statistics: {

        totalRuns,

        approvedRuns,

        pendingRuns,

        rejectedRuns,

        totalComments,

        bestRun,

      },

      history,

    };

  }

}