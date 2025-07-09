import { Model } from "mongoose";
import { CreateLocationDto } from "./dto/CreateLocationDto";
import { LocationDocument } from "./location.schema";
import { UpdateLocationDto } from "./dto/UpdateLocationDto";
export declare class LocationService {
    private locationModel;
    constructor(locationModel: Model<LocationDocument>);
    onModuleInit(): Promise<void>;
    create(data: CreateLocationDto): Promise<LocationDocument>;
    findAll(): Promise<LocationDocument[]>;
    update(id: string, data: UpdateLocationDto): Promise<LocationDocument | null>;
    delete(id: string): Promise<LocationDocument | null>;
}
