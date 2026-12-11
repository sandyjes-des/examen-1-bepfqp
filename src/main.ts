import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe ({
      whitelist: true, //elimina automaticamente cualquier propiedad extra que el cliente envia y que no este definida en el dto
      forbidNonWhitelisted: true, // no solo ingnora sino que rechaza toda la peticion y devuelve el http 404
      transform: true //convierte los datos planos(json) en una instancia real de la clase dto y transforma
    }),
  );

  await app.listen(process.env.PORT ?? 3001);

  console.log('Universidad A API iniciada');
  console.log(await app.getUrl());
}

bootstrap();