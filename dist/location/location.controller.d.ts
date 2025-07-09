import { LocationService } from "./location.service";
import { CreateLocationDto } from "./dto/CreateLocationDto";
import { UpdateLocationDto } from "./dto/UpdateLocationDto";
import { LocationDocument } from "./location.schema";
export declare class LocationController {
    private readonly locationService;
    constructor(locationService: LocationService);
    create(payload: CreateLocationDto): Promise<LocationDocument>;
    findAll(): Promise<LocationDocument[]>;
    update(payload: {
        id: string;
        location: UpdateLocationDto;
    }): Promise<LocationDocument | null>;
    delete(id: string): Promise<{
        message: string;
    }>;
}
