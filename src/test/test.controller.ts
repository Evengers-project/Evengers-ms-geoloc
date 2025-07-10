import { Controller, Get, Post, Body, Patch, Param, Delete, Inject, Query, ParseIntPipe } from "@nestjs/common"
import { ClientProxy } from "@nestjs/microservices"
import { firstValueFrom } from "rxjs" // convertit l'Obervable renvoyé par ClientProxy.send() en Promise
import { CreateLocationDto } from "src/location/dto/CreateLocationDto"
import { UpdateLocationDto } from "src/location/dto/UpdateLocationDto"
import { LocationDocument } from "src/location/location.schema"

@Controller("test")
export class TestController {
  constructor(
    @Inject("NATS")
    private readonly nats: ClientProxy,
  ) {}

  @Post("create")
  async create(@Body() body: CreateLocationDto): Promise<LocationDocument> {
    return await firstValueFrom(this.nats.send("create-location", body))
  }

  @Get("search")
  async finAll(): Promise<LocationDocument[]> {
    return await firstValueFrom(this.nats.send("search-location", {}))
  }

  @Patch("update/:id")
  async update(@Param("id") id: string, @Body() location: UpdateLocationDto): Promise<LocationDocument> {
    return await firstValueFrom(this.nats.send("update-location", { id, location }))
  }

  @Delete("delete/:id")
  async delete(@Param("id") id: string): Promise<{ message: string }> {
    return await firstValueFrom(this.nats.send("delete-location", id))
  }

  @Get("search-near/:objectType")
  async searchNear(
    @Param("objectType") objectType: string,
    @Query("lat") lat: string,
    @Query("lng") lng: string,
    @Query("radius", ParseIntPipe) radius: number,
  ) {
    const coordinates: [number, number] = [parseFloat(lng), parseFloat(lat)]
    return firstValueFrom(this.nats.send("search-location-by-coordinates-and-radius", { objectType, coordinates, radius }))
  }
}
