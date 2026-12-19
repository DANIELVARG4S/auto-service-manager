import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';

import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Role } from 'src/auth/roles.enum';
import { SelfOrAdminGuard } from 'src/auth/self-or-admin.guard';
import { Roles } from 'src/auth/roles.decorator';
import { GetUser } from 'src/auth/get-user.decorator';
import { User } from 'src/users/entities/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Obtener todos
  @Get()
  async getAllUsers() {
    return this.usersService.findAll();
  }

  // Endpoint dedicado para usuario autenticado
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMyProfile(@GetUser() user: User) {
    const { password, ...safeUser } = user;
    return safeUser;
  }

  // Obtener uno por ID: admin ve cualquiera, usuario solo su propio registro
  @UseGuards(JwtAuthGuard, SelfOrAdminGuard)
  @Get(':id')
  async getUserById(@Param('id') id: number) {
    return this.usersService.findOne(id);
  }

  // Crear
  @UseGuards(JwtAuthGuard)
  @Post()
  async createUser(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // Actualizar: admin o propio usuario
  @UseGuards(JwtAuthGuard, SelfOrAdminGuard)
  @Put(':id')
  async updateUser(
    @Param('id') id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  // Eliminar: admin o propio usuario
  @UseGuards(JwtAuthGuard, SelfOrAdminGuard)
  @Delete(':id')
  async deleteUser(@Param('id') id: number) {
    return this.usersService.remove(id);
  }
}
