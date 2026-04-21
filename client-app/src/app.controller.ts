import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { ApiKeyGuard } from './api-key.guard';
import { RequireService } from './require-service.decorator';

@ApiTags('Servicios') // Etiqueta general para agrupar los endpoints de esta clase
@ApiSecurity('AppId') 
@ApiSecurity('AppKey')
@UseGuards(ApiKeyGuard) // Protegemos esta ruta con nuestro guard de API Key
@RequireService('fdv') // Requerimos que la app tenga acceso al servicio 'fdv' para cualquier endpoint de este controlador
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOperation({ summary: 'Prueba de autenticación.' })
  @Get("test")
  async getSum(): Promise<String> {
    return this.appService.get_data();
  }

  @ApiOperation({ summary: 'Obtiene los servicios asociados a la app autenticada.' })
  @Get('mis-servicios')
  async obtenerMisServicios(@Req() request: any) {
    // 1. Extraemos el ID de la app que el Guard inyectó
    const appId = request.appAuth.id_app; 
    
    return this.appService.obtenerServiciosPorApp(appId);
  }
}
