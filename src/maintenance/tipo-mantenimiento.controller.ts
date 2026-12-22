import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { Role } from 'src/auth/roles.enum';
import { Roles } from 'src/auth/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { CreateTipoMantenimientoDto } from './dto/create-tipo-mantenimiento.dto';
import { UpdateTipoMantenimientoDto } from './dto/update-tipo-mantenimiento.dto';
import { TipoMantenimientoService } from './tipo-mantenimiento.service';

@Controller('maintenance-types')
@UseGuards(JwtAuthGuard)
export class TipoMantenimientoController {
  constructor(
    private readonly tipoMantenimientoService: TipoMantenimientoService,
  ) {}

  @Get()
  findAll() {
    return this.tipoMantenimientoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tipoMantenimientoService.findOne(id);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  create(@Body() createDto: CreateTipoMantenimientoDto) {
    return this.tipoMantenimientoService.create(createDto);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateTipoMantenimientoDto,
  ) {
    return this.tipoMantenimientoService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tipoMantenimientoService.remove(id);
  }
}
