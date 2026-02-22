import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'node:path';
import * as expressLayouts from 'express-ejs-layouts';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
  );

  // Static files
  app.useStaticAssets(join(__dirname, '..', 'public'));

  // Views folder
  app.setBaseViewsDir(join(__dirname, '..', 'views'));

  // View engine
  app.setViewEngine('ejs');

  // Enable layouts
  app.use(expressLayouts);
  app.set('layout', 'layouts/layout'); // default layout file

  // Use environment PORT (Fly sets this to 8080 automatically)
  // Bind explicitly to '0.0.0.0' so Fly Proxy can reach it
  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;
  await app.listen(port, '0.0.0.0');

  // Helpful log to confirm in deployment logs
  console.log(`NestJS app is listening on http://0.0.0.0:${port}`);
}

bootstrap();