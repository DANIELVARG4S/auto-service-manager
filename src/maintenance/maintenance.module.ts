import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MaintenanceService } from './maintenance.service';
import { MaintenanceController } from './maintenance.controller';
import { Mantenimiento } from './entities/mantenimientos.entity';
import { TipoMantenimiento } from './entities/tipo-mantenimiento.entity';
import { TipoMantenimientoController } from './tipo-mantenimiento.controller';
import { TipoMantenimientoService } from './tipo-mantenimiento.service';

@Module({
  imports: [TypeOrmModule.forFeature([Mantenimiento, TipoMantenimiento])],
  providers: [MaintenanceService, TipoMantenimientoService],
  controllers: [MaintenanceController, TipoMantenimientoController],
  exports: [MaintenanceService, TipoMantenimientoService],
})
export class MaintenanceModule {}
