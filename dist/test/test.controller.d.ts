import { ClientProxy } from "@nestjs/microservices";
import { CreateLocationDto } from "src/location/dto/CreateLocationDto";
import { UpdateLocationDto } from "src/location/dto/UpdateLocationDto";
import { LocationDocument } from "src/location/location.schema";
export declare class TestController {
    private readonly nats;
    constructor(nats: ClientProxy);
    create(body: CreateLocationDto): Promise<LocationDocument>;
    finAll(): Promise<LocationDocument[]>;
    update(id: string, location: UpdateLocationDto): Promise<LocationDocument>;
    delete(id: string): Promise<{
        message: string;
    }>;
}
