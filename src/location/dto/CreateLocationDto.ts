import { IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateLocationDto {
  @IsString()
  @IsNotEmpty()
  objectType: string

  @IsNumber()
  @IsNotEmpty()
  objetctId: number

  @IsNotEmpty()
  location: {
    type: "Point"
    coordinates: [number, number]
  }
}
