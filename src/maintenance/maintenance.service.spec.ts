import { Repository } from 'typeorm';
import { Role } from 'src/auth/roles.enum';
import { User } from 'src/users/entities/user.entity';
import { MaintenanceRow, MaintenanceService } from './maintenance.service';
import { Mantenimiento } from './entities/mantenimientos.entity';

describe('MaintenanceService', () => {
  let service: MaintenanceService;

  beforeEach(() => {
    service = new MaintenanceService({} as Repository<Mantenimiento>);
  });

  it('returns all maintenance records for an administrator', async () => {
    const admin = { id: 1, rol_id: Role.ADMIN } as User;
    const records = [{ id: 1 }] as unknown as MaintenanceRow[];
    jest.spyOn(service, 'findAll').mockResolvedValue(records);

    await expect(service.findForUser(admin)).resolves.toBe(records);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('returns only the user maintenance records for a regular user', async () => {
    const user = { id: 7, rol_id: Role.USUARIO } as User;
    const records = [{ id: 2, usuario_id: 7 }] as unknown as MaintenanceRow[];
    jest.spyOn(service, 'findByUserId').mockResolvedValue(records);

    await expect(service.findForUser(user)).resolves.toBe(records);
    expect(service.findByUserId).toHaveBeenCalledWith(7);
  });
});
