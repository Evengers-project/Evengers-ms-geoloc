export class CreateLocationDto {
  objectType: string
  objetctId: number
  location: {
    type: 'Point'
    coordinates: [number, number]
  }
}
