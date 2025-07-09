import { Inject, Injectable } from "@nestjs/common"
import { ClientProxy } from "@nestjs/microservices"
import { CreateLocationDto } from "src/location/dto/CreateLocationDto"

@Injectable()
export class TestService {
  // constructor(private readonly natsService: NatsService) {}

  // async createLocation(payload: CreateLocationDto) {
  //   return this.client.send("location-create", payload)
  // }

  // async findAllLocations() {
  //   return this.client.send("location-findAll", {})
  // }
}
