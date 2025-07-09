import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { MicroserviceOptions, Transport } from "@nestjs/microservices"

async function bootstrap() {
  // 👉 Crée une app NestJS normale (serveur HTTP)
  const app = await NestFactory.create(AppModule)

  // 👉 Connecte aussi un microservice NATS à la même app
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.NATS,
    options: {
      servers: ["nats://localhost:4222"],
    },
  })

  // ✅ Démarre les deux
  await app.startAllMicroservices()
  await app.listen(3000) // maintenant, ton /test/search fonctionnera
}
bootstrap()
