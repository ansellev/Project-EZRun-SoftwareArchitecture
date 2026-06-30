import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { CommentsService } from './comments.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { CreateCommentDto } from './dto/create-comment.dto';

@Controller('comments')
export class CommentsController {
  constructor(
    private commentsService: CommentsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Req() req,
    @Body() dto: CreateCommentDto,
  ) {
    return this.commentsService.create(
      req.user.userId,
      dto,
    );
  }

  @Get('run/:runId')
  findByRun(
    @Param('runId') runId: string,
  ) {
    return this.commentsService.findByRun(
      runId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  delete(
    @Req() req,
    @Param('id') id: string,
  ) {
    return this.commentsService.delete(
      req.user,
      id,
    );
  }
}