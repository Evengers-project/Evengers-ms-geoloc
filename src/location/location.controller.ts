import { Controller } from "@nestjs/common"
import { LocationService } from "./location.service"
import { MessagePattern, Payload } from "@nestjs/microservices"
import { CreateLocationDto } from "./dto/CreateLocationDto"
import { UpdateLocationDto } from "./dto/UpdateLocationDto"
import { LocationDocument } from "./location.schema"

@Controller()
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @MessagePattern("create-location")
  async create(@Payload() payload: CreateLocationDto): Promise<LocationDocument> {
    const t = await this.locationService.create(payload)
    return t
  }

  @MessagePattern("search-location")
  async findAll(): Promise<LocationDocument[]> {
    return await this.locationService.findAll()
  }

  @MessagePattern("update-location")
  async update(@Payload() payload: { id: string; location: UpdateLocationDto }): Promise<LocationDocument | null> {
    return await this.locationService.update(payload.id, payload.location)
  }

  @MessagePattern("delete-location")
  async delete(@Payload() id: string): Promise<{ message: string }> {
    await this.locationService.delete(id)
    return { message: "Location deleted" }
  }

  @MessagePattern("search-location-by-coordinates-and-radius")
  async searchByPointAndRadius(@Payload() data: { coordinates: [number, number]; radius: number; objectType: string }): Promise<LocationDocument[]> {
    const { coordinates, radius, objectType } = data
    return this.locationService.searchByPointAndRadius(coordinates, radius, objectType)
  }
}
