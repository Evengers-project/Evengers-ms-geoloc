import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import { HydratedDocument } from "mongoose"

export type LocationDocument = HydratedDocument<Location>

@Schema()
export class Location {
  @Prop({ required: true })
  objectType: string

  @Prop({ required: true })
  objectId: number

  // format GeoJson
  @Prop({
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
    },
  })
  location: {
    type: "Point"
    coordinates: [number, number]
  }
}

// Création du schema à partir de la classe Location
export const LocationSchema = SchemaFactory.createForClass(Location)

// Ajout d'un index composé de objetcId et objectType unique
LocationSchema.index({ objectType: 1, objectId: 1 }, { unique: true })

// Création de l’index géospatial 2dsphere pour les requêtes geo
LocationSchema.index({ location: "2dsphere" })
