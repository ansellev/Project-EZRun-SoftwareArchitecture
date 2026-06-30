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

import { CategoriesService } from './categories.service';

import { CreateCategoryDto } from './dto/create-category.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('categories')
export class CategoriesController {
  constructor(
    private readonly categoriesService: CategoriesService,
  ) {}

  @UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('ADMIN')
@Post()
  create(
    @Body() dto: CreateCategoryDto,
  ) {
    return this.categoriesService.create(dto);
  }

  @Get()
  findAll() {
    return this.categoriesService.findAll();
  }

  @Get('game/:gameId')
  findByGame(
    @Param('gameId') gameId: string,
  ) {
    return this.categoriesService.findByGame(gameId);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.categoriesService.findOne(id);
  }

  @UseGuards(
  JwtAuthGuard,
  RolesGuard,
)
@Roles('ADMIN')
@Patch(':id')
update(
  @Param('id') id: string,
  @Body() dto: UpdateCategoryDto,
) {
  return this.categoriesService.update(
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
  return this.categoriesService.delete(id);
}
}