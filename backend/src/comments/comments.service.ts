import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentsService {

  constructor(

    private prisma: PrismaService,

  ) {}

  async create(

    userId:string,

    dto:CreateCommentDto,

  ){

    return this.prisma.comment.create({

      data:{

        content:dto.content,

        user:{

          connect:{

            user_id:userId,

          },

        },

        run:{

          connect:{

            run_id:dto.runId,

          },

        },

      },

    });

  }

  async findByRun(runId:string){

    return this.prisma.comment.findMany({

      where:{

        run_id:runId,

      },

      include:{

        user:{

          select:{

            user_id: true,

            username:true,

          },

        },

      },

      orderBy:{

        created_at:"desc",

      },

    });

  }

  async delete(
  user,
  commentId: string,
) {

  const comment =
    await this.prisma.comment.findUnique({

      where: {

        comment_id: commentId,

      },

    });

  if (!comment) {

    throw new NotFoundException(
      "Comment not found",
    );

  }

  const isOwner =
    comment.user_id === user.userId;

  const isAdmin =
    user.role === "ADMIN";

  if (!isOwner && !isAdmin) {

    throw new ForbiddenException(
      "You cannot delete this comment.",
    );

  }

  return this.prisma.comment.delete({

    where: {

      comment_id: commentId,

    },

  });

}
}