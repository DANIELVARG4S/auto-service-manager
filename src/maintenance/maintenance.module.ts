import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MaintenanceService } from './maintenance.service';
import { MaintenanceController } from './maintenance.controller';
import { Mantenimiento } from './entities/mantenimientos.entity';
import { TipoMantenimiento } from './entities/tipo-mantenimiento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mantenimiento, TipoMantenimiento])],
  providers: [MaintenanceService],
  controllers: [MaintenanceController],
  exports: [MaintenanceService],
})
export class MaintenanceModule {}
