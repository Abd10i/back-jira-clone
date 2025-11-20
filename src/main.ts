import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


app.enableCors({
  origin: ["http://localhost:4321", "http://localhost:4322"],
  methods: "GET,POST,PUT,PATCH,DELETE",
  allowedHeaders: "Content-Type, Authorization",
});


  await app.listen(3000);
  console.log("🚀 Backend running at http://localhost:3000");
}
bootstrap();
