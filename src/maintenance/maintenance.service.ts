import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Mantenimiento } from './entities/mantenimientos.entity';
import { Repository } from 'typeorm';
import { TipoMantenimiento } from './entities/tipo-mantenimiento.entity';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { User } from 'src/users/entities/user.entity';
import { Role } from 'src/auth/roles.enum';

export interface MaintenanceRow {
  id: number;
  usuario_id: number;
  nombre: string;
  marca: string;
  tipo_mantenimiento: string;
  fecha: Date;
  kilometraje: number;
  descripcion: string;
  costo: number;
  tipo_mantenimiento_descripcion: string;
}

@Injectable()
export class MaintenanceService {
  constructor(
    @InjectRepository(Mantenimiento)
      private mantenimientosRepository: Repository<Mantenimiento>
  ) {}

  async findAll(): Promise<MaintenanceRow[]> {
    return this.mantenimientosRepository
      .createQueryBuilder('man')
      .innerJoin('man.vehiculo', 'vehiculo')
      .innerJoin('vehiculo.usuario', 'usuario')
      .innerJoin(
        TipoMantenimiento,
        'tipo_man',
        'tipo_man.id = man.tipo_mantenimiento_id',
      )
      .select('man.id', 'id')
      .addSelect('vehiculo.usuario_id', 'usuario_id')
      .addSelect('usuario.nombre', 'nombre')
      .addSelect('vehiculo.marca', 'marca')
      .addSelect('tipo_man.nombre', 'tipo_mantenimiento')
      .addSelect('man.fecha', 'fecha')
      .addSelect('man.kilometraje', 'kilometraje')
      .addSelect('man.descripcion', 'descripcion')
      .addSelect('man.costo', 'costo')
      .addSelect('tipo_man.descripcion', 'tipo_mantenimiento_descripcion')
      .getRawMany<MaintenanceRow>();
  }

  async findForUser(user: User): Promise<MaintenanceRow[]> {
    if (Number(user.rol_id) === Role.ADMIN) {
      return this.findAll();
    }

    return this.findByUserId(user.id);
  }

  async findOne(id: number): Promise<Mantenimiento | null> {
    return this.mantenimientosRepository.findOne({ where: { id } });
  }

  async findOneForUser(id: number, user: User): Promise<Mantenimiento> {
    const mantenimiento = await this.mantenimientosRepository.findOne({
      where: { id },
      relations: { vehiculo: true },
    });

    if (!mantenimiento) {
      throw new NotFoundException('Mantenimiento no encontrado');
    }

    if (
      Number(user.rol_id) !== Role.ADMIN &&
      mantenimiento.vehiculo.usuario_id !== user.id
    ) {
      throw new ForbiddenException('Solo puedes ver tus propios mantenimientos');
    }

    return mantenimiento;
  }

  async create(mantenimientoData: Partial<Mantenimiento>): Promise<Mantenimiento> {
    const mantenimiento = this.mantenimientosRepository.create(mantenimientoData);
    return this.mantenimientosRepository.save(mantenimiento);
  }

  async update(id: number, updateData: Partial<Mantenimiento>): Promise<Mantenimiento> {
    await this.mantenimientosRepository.update(id, updateData);
    return this.findOne(id) as Promise<Mantenimiento>;
  }

  async remove(id: number): Promise<void> {
    await this.mantenimientosRepository.delete(id);
  }


  //mantenimientos por usuario solo muestra los mantenimientos de los vehiculos del usuario logueado
  async findByUserId(usuario_id: number): Promise<MaintenanceRow[]> {
    return this.mantenimientosRepository
      .createQueryBuilder('man')
      .innerJoin('man.vehiculo', 'vehiculo')
      .innerJoin('vehiculo.usuario', 'usuario')
      .innerJoin(
        TipoMantenimiento,
        'tipo_man',
        'tipo_man.id = man.tipo_mantenimiento_id',
      )
      .select('man.id', 'id')
      .addSelect('vehiculo.usuario_id', 'usuario_id')
      .addSelect('usuario.nombre', 'nombre')
      .addSelect('vehiculo.marca', 'marca')
      .addSelect('tipo_man.nombre', 'tipo_mantenimiento')
      .addSelect('man.fecha', 'fecha')
      .addSelect('man.kilometraje', 'kilometraje')
      .addSelect('man.descripcion', 'descripcion')
      .addSelect('man.costo', 'costo')
      .addSelect('tipo_man.descripcion', 'tipo_mantenimiento_descripcion')
      .where('vehiculo.usuario_id = :usuario_id', { usuario_id })
      .getRawMany<MaintenanceRow>();
  }
}
