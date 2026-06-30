import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { GamesModule } from './games/games.module';
import { CategoriesModule } from './categories/categories.module';
import { RunsModule } from './runs/runs.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [PrismaModule,UsersModule,
    AuthModule,
    GamesModule,
    CategoriesModule,
    RunsModule,
    CommentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
