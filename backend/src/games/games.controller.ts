import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  Patch,
  Delete,
} from '@nestjs/common';

import { GamesService } from './games.service';
import { CreateGameDto } from './dto/create-game.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdateGameDto } from './dto/update-game.dto';
import { Query } from '@nestjs/common';

import { RolesGuard }
from '../auth/guards/roles.guard';

import { Roles }
from '../auth/decorators/roles.decorator';

@Controller('games')
export class GamesController {
  constructor(
    private readonly gamesService: GamesService,
  ) {}

  @UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('ADMIN')
@Post()
create(
  @Body() dto: CreateGameDto,
) {
  return this.gamesService.create(dto);
}

  @Get()
  findAll() {
    return this.gamesService.findAll();
  }

  @Get('search')
search(
  @Query('title') title: string,
) {
  return this.gamesService.search(title);
}

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.gamesService.findOne(id);
  }

  @UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('ADMIN')
@Patch(':id')
update(
  @Param('id') id: string,
  @Body() dto: UpdateGameDto,
) {
  return this.gamesService.update(
    id,
    dto,
  );
}

@UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('ADMIN')
@Delete(':id')
remove(
  @Param('id') id: string,
) {
  return this.gamesService.delete(id);
}
}