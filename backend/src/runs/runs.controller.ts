import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { RunsService } from './runs.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

import { Roles } from '../auth/decorators/roles.decorator';

import { CurrentUser } from '../common/decorators/current-user.decorator';

import { CreateRunDto } from './dto/create-run.dto';

@Controller('runs')
export class RunsController {

  constructor(

    private readonly runsService: RunsService,

  ) {}

  // ==========================
  // SUBMIT RUN
  // ==========================

  @UseGuards(JwtAuthGuard)
  @Post()
  create(

    @CurrentUser() user,

    @Body() dto: CreateRunDto,

  ) {

    return this.runsService.create(

      user.userId,

      dto,

    );

  }

  // ==========================
  // GET ALL RUNS
  // ==========================

  @Get()
  findAll(

    @Query('page') page='1',

    @Query('limit') limit='10',

  ){

    return this.runsService.findAll(

      Number(page),

      Number(limit),

    );

  }

  // ==========================
  // LEADERBOARD
  // ==========================

  @Get('leaderboard/:gameId/:categoryId')
  leaderboard(

    @Param('gameId') gameId:string,

    @Param('categoryId') categoryId:string,

  ){

    return this.runsService.leaderboard(

      gameId,

      categoryId,

    );

  }

  // ==========================
  // APPROVE
  // ==========================

  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )
  @Roles('ADMIN')
  @Patch(':id/approve')
  approve(

    @Param('id') id:string,

  ){

    return this.runsService.approve(id);

  }

  // ==========================
  // REJECT
  // ==========================

  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )
  @Roles('ADMIN')
  @Patch(':id/reject')
  reject(

    @Param('id') id:string,

  ){

    return this.runsService.reject(id);

  }

  @Get('user/:userId')
  findByUser(

    @Param('userId') userId:string,

  ){

    return this.runsService.findByUser(

      userId,

    );

  }

  // ==========================
  // RUNS BY CATEGORY
  // ==========================

  @Get('category/:categoryId')
  findByCategory(

    @Param('categoryId') categoryId:string,

  ){

    return this.runsService.findByCategory(

      categoryId,

    );

  }

  // ==========================
  // DASHBOARD STATS
  // ==========================

  @Get('stats/dashboard')
  getStats(){

    return this.runsService.getStats();

  }

  // ==========================
  // TOP PLAYERS
  // ==========================

  @Get('leaderboard/global')
  topPlayers(){

    return this.runsService.topPlayers();

  }

  @UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('ADMIN')
@Get('admin/filter')
findAdminRuns(

  @Query('status') status?: string,

  @Query('gameId') gameId?: string,

  @Query('categoryId') categoryId?: string,

) {

  return this.runsService.findAdminRuns(

    status,

    gameId,

    categoryId,

  );

}

  // ==========================
  // GET RUN BY ID
  // ==========================

  @Get(':id')
  findOne(

    @Param('id') id:string,

  ){

    return this.runsService.findOne(id);

  }

  // ==========================
  // RUNS BY USER
  // ==========================

  

}