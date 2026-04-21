import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ServiciosModule } from './servicios/servicios.modules';

@Module({
  imports: [PrismaModule, AuthModule, ServiciosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
