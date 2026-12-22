import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTipoMantenimientoDto } from './dto/create-tipo-mantenimiento.dto';
import { UpdateTipoMantenimientoDto } from './dto/update-tipo-mantenimiento.dto';
import { TipoMantenimiento } from './entities/tipo-mantenimiento.entity';

@Injectable()
export class TipoMantenimientoService {
  constructor(
    @InjectRepository(TipoMantenimiento)
    private readonly tipoMantenimientoRepository: Repository<TipoMantenimiento>,
  ) {}

  findAll(): Promise<TipoMantenimiento[]> {
    return this.tipoMantenimientoRepository.find();
  }

  async findOne(id: number): Promise<TipoMantenimiento> {
    const tipoMantenimiento = await this.tipoMantenimientoRepository.findOne({
      where: { id },
    });

    if (!tipoMantenimiento) {
      throw new NotFoundException('Tipo de mantenimiento no encontrado');
    }

    return tipoMantenimiento;
  }

  create(
    createDto: CreateTipoMantenimientoDto,
  ): Promise<TipoMantenimiento> {
    const tipoMantenimiento = this.tipoMantenimientoRepository.create({
      ...createDto,
      estatus: createDto.estatus ?? 1,
    });

    return this.tipoMantenimientoRepository.save(tipoMantenimiento);
  }

  async update(
    id: number,
    updateDto: UpdateTipoMantenimientoDto,
  ): Promise<TipoMantenimiento> {
    const tipoMantenimiento = await this.findOne(id);
    this.tipoMantenimientoRepository.merge(tipoMantenimiento, updateDto);
    return this.tipoMantenimientoRepository.save(tipoMantenimiento);
  }

  async remove(id: number): Promise<TipoMantenimiento> {
    const tipoMantenimiento = await this.findOne(id);
    tipoMantenimiento.estatus = 0;
    return this.tipoMantenimientoRepository.save(tipoMantenimiento);
  }
}
