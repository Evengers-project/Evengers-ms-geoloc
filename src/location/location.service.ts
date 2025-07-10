import { Injectable } from "@nestjs/common"
import { Model } from "mongoose"
import { CreateLocationDto } from "./dto/CreateLocationDto"
import { InjectModel } from "@nestjs/mongoose"
import { Location, LocationDocument } from "./location.schema"
import { UpdateLocationDto } from "./dto/UpdateLocationDto"

@Injectable()
export class LocationService {
  constructor(
    @InjectModel(Location.name)
    private locationModel: Model<LocationDocument>,
  ) {}

  async onModuleInit() {
    await this.locationModel.init() // Crée la collection et les index dès le lancement du serveur
    console.log("📦 Collection Location prête")
  }

  //CRUD

  async create(data: CreateLocationDto): Promise<LocationDocument> {
    const location = new this.locationModel(data)
    return await location.save()
  }

  async findAll(): Promise<LocationDocument[]> {
    return this.locationModel.find().exec()
  }

  async update(id: string, data: UpdateLocationDto): Promise<LocationDocument | null> {
    return this.locationModel.findByIdAndUpdate(id, { $set: data }, { new: true }).exec()
  }

  async delete(id: string): Promise<LocationDocument | null> {
    return this.locationModel.findByIdAndDelete(id).exec()
  }

  async findByObjectType(objectType: string): Promise<LocationDocument[]> {
    return this.locationModel.find({objectType}).exec()
  }

  // Recherche selon un point et un rayon donnés

  async searchByPointAndRadius(coordinates: [number, number], radius: number, objectType: string): Promise<LocationDocument[]> {
    return this.locationModel.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: coordinates },
          spherical: true,
          maxDistance: radius,
          distanceField: "distance",
        },
      },
      {
        $match: {
          objectType: objectType,
        },
      },
    ])
  }
}
