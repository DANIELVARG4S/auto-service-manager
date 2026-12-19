import { Reflector } from '@nestjs/core';
import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { RolesGuard } from './roles.guard';
import { SelfOrAdminGuard } from './self-or-admin.guard';
import { Role } from './roles.enum';

describe('RolesGuard', () => {
  it('permite acceso a ADMIN cuando el endpoint exige ADMIN', () => {
    const guard = new RolesGuard(new Reflector());
    const handler = {};
    const context = {
      switchToHttp: () => ({
        getRequest: () => ({ user: { rol_id: Role.ADMIN } }),
      }),
      getHandler: () => handler,
      getClass: () => ({}),
    } as any;

    Reflect.defineMetadata('roles', [Role.ADMIN], handler);

    expect(guard.canActivate(context)).toBe(true);
  });

  it('rechaza acceso de USUARIO cuando el endpoint exige ADMIN', () => {
    const guard = new RolesGuard(new Reflector());
    const handler = {};
    const context = {
      switchToHttp: () => ({
        getRequest: () => ({ user: { rol_id: Role.USUARIO } }),
      }),
      getHandler: () => handler,
      getClass: () => ({}),
    } as any;

    Reflect.defineMetadata('roles', [Role.ADMIN], handler);

    expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
  });
});

describe('SelfOrAdminGuard', () => {
  it('permite que un usuario vea su propia información', () => {
    const guard = new SelfOrAdminGuard();
    const context = {
      switchToHttp: () => ({
        getRequest: () => ({
          user: { id: 1, rol_id: Role.USUARIO },
          params: { id: '1' },
        }),
      }),
    } as any;

    expect(guard.canActivate(context)).toBe(true);
  });

  it('permite a ADMIN ver la información de cualquier usuario', () => {
    const guard = new SelfOrAdminGuard();
    const context = {
      switchToHttp: () => ({
        getRequest: () => ({
          user: { id: 99, rol_id: Role.ADMIN },
          params: { id: '1' },
        }),
      }),
    } as any;

    expect(guard.canActivate(context)).toBe(true);
  });

  it('rechaza a un usuario que intenta ver otro usuario', () => {
    const guard = new SelfOrAdminGuard();
    const context = {
      switchToHttp: () => ({
        getRequest: () => ({
          user: { id: 1, rol_id: Role.USUARIO },
          params: { id: '2' },
        }),
      }),
    } as any;

    expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
  });
});
