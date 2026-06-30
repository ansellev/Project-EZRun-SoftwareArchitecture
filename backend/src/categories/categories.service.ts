import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateCategoryDto } from './dto/create-category.dto';

import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    private prisma: PrismaService,
  ) {}

  async create(dto: CreateCategoryDto) {
    return this.prisma.category.create({
      data: {
        name: dto.name,
        game_id: dto.game_id,
      },
    });
  }

  async findAll() {
    return this.prisma.category.findMany({
      include: {
        game: true,
      },
    });
  }

  async findByGame(gameId: string) {
    return this.prisma.category.findMany({
      where: {
        game_id: gameId,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.category.findUnique({
      where: {
        category_id: id,
      },
      include: {
        game: true,
      },
    });
  }

  async update(
  id: string,
  dto: UpdateCategoryDto,
) {
  return this.prisma.category.update({
    where: {
      category_id: id,
    },
    data: dto,
  });
}

async delete(id: string) {
  return this.prisma.category.delete({
    where: {
      category_id: id,
    },
  });
}
}