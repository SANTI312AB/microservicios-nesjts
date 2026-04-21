import { Module } from "@nestjs/common";
import { ServicioController } from "./servicio.controller";
import { Servicios } from "./servicios";

@Module({
    controllers:[ServicioController],
    providers:[Servicios],
    exports:[Servicios]
})
export class ServiciosModule{}