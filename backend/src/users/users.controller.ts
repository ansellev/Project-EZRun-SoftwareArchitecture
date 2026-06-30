import {
  Controller,
  Get,
  Param,
  NotFoundException,
} from '@nestjs/common';

import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

  constructor(

    private readonly usersService: UsersService,

  ) {}

  // ==========================
  // GET ALL USERS
  // ==========================

  @Get()
  async getUsers() {

    return this.usersService.findAll();

  }

  // ==========================
  // GET USER PROFILE
  // ==========================

  @Get(':id/profile')
  async getProfile(

    @Param('id') id: string,

  ) {

    const profile =

      await this.usersService.getProfile(id);

    if (!profile) {

      throw new NotFoundException(

        'User not found',

      );

    }

    return profile;

  }

}