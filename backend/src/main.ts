import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  await app.listen(4000);

  console.log('NestJS GraphQL server ready at http://localhost:4000/graphql');
}

void bootstrap();