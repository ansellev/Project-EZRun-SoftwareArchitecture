import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import {
  FileInterceptor,
} from '@nestjs/platform-express';

import {
  diskStorage,
} from 'multer';

import {
  extname,
} from 'path';

import type { Express } from 'express';

import { GamesService } from './games.service';

import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('games')
export class GamesController {

  constructor(
    private readonly gamesService: GamesService,
  ) {}

  // =========================
  // CREATE GAME
  // =========================

  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )

  @Roles('ADMIN')

  @Post()

  @UseInterceptors(

    FileInterceptor(
      'image',
      {
        storage: diskStorage({

          destination:
            './uploads',

          filename: (
            req,
            file,
            callback,
          ) => {

            const uniqueName =
              `${Date.now()}-${Math.round(
                Math.random() * 1e9,
              )}${extname(file.originalname)}`;

            callback(
              null,
              uniqueName,
            );

          },

        }),

        fileFilter: (
          req,
          file,
          callback,
        ) => {

          if (
            !file.mimetype.startsWith(
              'image/',
            )
          ) {

            return callback(
              new Error(
                'Only image files are allowed',
              ),
              false,
            );

          }

          callback(
            null,
            true,
          );

        },

        limits: {

          fileSize:
            5 * 1024 * 1024,

        },

      },
    ),

  )

  create(

    @Body()
    dto: CreateGameDto,

    @UploadedFile()
    file?: Express.Multer.File,

  ) {

    const imageUrl =
      file
        ? `/uploads/${file.filename}`
        : undefined;

    return this.gamesService.create(
      dto,
      imageUrl,
    );

  }

  // =========================
  // GET ALL
  // =========================

  @Get()

  findAll() {

    return this.gamesService.findAll();

  }

  // =========================
  // SEARCH
  // =========================

  @Get('search')

  search(
    @Query('title')
    title: string,
  ) {

    return this.gamesService.search(
      title,
    );

  }

  // =========================
  // GET ONE
  // =========================

  @Get(':id')

  findOne(
    @Param('id')
    id: string,
  ) {

    return this.gamesService.findOne(
      id,
    );

  }

  // =========================
  // UPDATE
  // =========================

  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )

  @Roles('ADMIN')

  @Patch(':id')

  @UseInterceptors(

    FileInterceptor(
      'image',
      {
        storage: diskStorage({

          destination:
            './uploads',

          filename: (
            req,
            file,
            callback,
          ) => {

            const uniqueName =
              `${Date.now()}-${Math.round(
                Math.random() * 1e9,
              )}${extname(file.originalname)}`;

            callback(
              null,
              uniqueName,
            );

          },

        }),

        fileFilter: (
          req,
          file,
          callback,
        ) => {

          if (
            !file.mimetype.startsWith(
              'image/',
            )
          ) {

            return callback(
              new Error(
                'Only image files are allowed',
              ),
              false,
            );

          }

          callback(
            null,
            true,
          );

        },

        limits: {

          fileSize:
            5 * 1024 * 1024,

        },

      },
    ),

  )

  update(

    @Param('id')
    id: string,

    @Body()
    dto: UpdateGameDto,

    @UploadedFile()
    file?: Express.Multer.File,

  ) {

    const imageUrl =
      file
        ? `/uploads/${file.filename}`
        : undefined;

    return this.gamesService.update(
      id,
      dto,
      imageUrl,
    );

  }

  // =========================
  // DELETE
  // =========================

  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )

  @Roles('ADMIN')

  @Delete(':id')

  remove(
    @Param('id')
    id: string,
  ) {

    return this.gamesService.delete(
      id,
    );

  }

}