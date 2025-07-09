import { Module } from "@nestjs/common"
import { AppController } from "./app.controller"
import { AppService } from "./app.service"
import { MongooseModule } from "@nestjs/mongoose"
import { LocationModule } from "./location/location.module"
import { TestModule } from "./test/test.module"

@Module({
  imports: [MongooseModule.forRoot("mongodb://admin:admin@localhost:27017/location?authSource=admin"), LocationModule, TestModule, LocationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
