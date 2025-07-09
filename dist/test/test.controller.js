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
exports.TestController = void 0;
const common_1 = require("@nestjs/common");
const microservices_1 = require("@nestjs/microservices");
const rxjs_1 = require("rxjs");
const CreateLocationDto_1 = require("../location/dto/CreateLocationDto");
const UpdateLocationDto_1 = require("../location/dto/UpdateLocationDto");
let TestController = class TestController {
    nats;
    constructor(nats) {
        this.nats = nats;
    }
    async create(body) {
        return await (0, rxjs_1.firstValueFrom)(this.nats.send("create-location", body));
    }
    async finAll() {
        return await (0, rxjs_1.firstValueFrom)(this.nats.send("search-location", {}));
    }
    async update(id, location) {
        return await (0, rxjs_1.firstValueFrom)(this.nats.send("update-location", { id, location }));
    }
    async delete(id) {
        return await (0, rxjs_1.firstValueFrom)(this.nats.send("delete-location", id));
    }
};
exports.TestController = TestController;
__decorate([
    (0, common_1.Post)("create"),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateLocationDto_1.CreateLocationDto]),
    __metadata("design:returntype", Promise)
], TestController.prototype, "create", null);
__decorate([
    (0, common_1.Get)("search"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TestController.prototype, "finAll", null);
__decorate([
    (0, common_1.Patch)("update/:id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateLocationDto_1.UpdateLocationDto]),
    __metadata("design:returntype", Promise)
], TestController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)("delete/:id"),
    __param(0, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TestController.prototype, "delete", null);
exports.TestController = TestController = __decorate([
    (0, common_1.Controller)("test"),
    __param(0, (0, common_1.Inject)("NATS")),
    __metadata("design:paramtypes", [microservices_1.ClientProxy])
], TestController);
//# sourceMappingURL=test.controller.js.map