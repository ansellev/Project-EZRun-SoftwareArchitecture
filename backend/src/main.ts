import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';

import { AppModule } from './app.module';

import { ValidationPipe } from '@nestjs/common';

import {
  DocumentBuilder,
  SwaggerModule,
} from '@nestjs/swagger';

import { join } from 'path';

async function bootstrap() {

  const app =
    await NestFactory.create<NestExpressApplication>(
      AppModule,
    );

  // =========================
  // STATIC UPLOADS
  // =========================

  app.useStaticAssets(
    join(__dirname, '..', 'uploads'),
    {
      prefix: '/uploads/',
    },
  );

  // =========================
  // CORS
  // =========================

  app.enableCors();

  // =========================
  // VALIDATION
  // =========================

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // =========================
  // SWAGGER
  // =========================

  const config =
    new DocumentBuilder()
      .setTitle('EZRUN API')
      .setDescription(
        'EZRUN Speedrunning Platform API',
      )
      .setVersion('1.0')
      .addBearerAuth()
      .build();

  const document =
    SwaggerModule.createDocument(
      app,
      config,
    );

  SwaggerModule.setup(
    'api/docs',
    app,
    document,
  );

  // =========================
  // SERVER
  // =========================

  const PORT =
    process.env.PORT || 3000;

  await app.listen(
    PORT,
    '0.0.0.0',
  );

  console.log(
    `🚀 EZRUN API running on http://localhost:${PORT}`,
  );

  console.log(
    `📁 Images available at http://localhost:${PORT}/uploads/`,
  );

  console.log(
    `📖 Swagger: http://localhost:${PORT}/api/docs`,
  );
}

bootstrap();