import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Location, LocationSchema } from "./location.schema"
import { LocationController } from "./location.controller"
import { LocationService } from "./location.service"

@Module({
  imports: [
    // Enregistre le schema dans Mongoose
    MongooseModule.forFeature([{ name: Location.name, schema: LocationSchema }]),
  ],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
