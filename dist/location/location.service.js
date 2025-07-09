"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocationService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const location_schema_1 = require("./location.schema");
let LocationService = class LocationService {
    locationModel;
    constructor(locationModel) {
        this.locationModel = locationModel;
    }
    async onModuleInit() {
        await this.locationModel.init();
        console.log("📦 Collection Location prête");
    }
    async create(data) {
        const location = new this.locationModel(data);
        return await location.save();
    }
    async findAll() {
        return this.locationModel.find().exec();
    }
    async update(id, data) {
        return this.locationModel.findByIdAndUpdate(id, { $set: data }, { new: true }).exec();
    }
    async delete(id) {
        return this.locationModel.findByIdAndDelete(id).exec();
    }
};
exports.LocationService = LocationService;
exports.LocationService = LocationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(location_schema_1.Location.name)),
    __metadata("design:paramtypes", [mongoose_1.Model])
], LocationService);
//# sourceMappingURL=location.service.js.map