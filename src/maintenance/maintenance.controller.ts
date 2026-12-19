import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { MaintenanceService } from './maintenance.service';
import { CreateMaintenanceDto } from './dto/CreateMaintenanceDto.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';
import { User } from 'src/users/entities/user.entity';

@Controller('maintenance')
export class MaintenanceController {
  constructor(private readonly maintenanceService: MaintenanceService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getAllMaintenance(@GetUser() user: User) {
    return this.maintenanceService.findForUser(user);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getMaintenanceById(
    @Param('id') id: number,
    @GetUser() user: User,
  ) {
    return this.maintenanceService.findOneForUser(id, user);
  }

  @Post()
  async createMaintenance(@Body() createMaintenanceDto: CreateMaintenanceDto) {
    return this.maintenanceService.create(createMaintenanceDto);
  }
}
