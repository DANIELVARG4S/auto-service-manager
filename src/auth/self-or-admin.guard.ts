import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Role } from './roles.enum';

@Injectable()
export class SelfOrAdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const targetUserId = Number(request.params?.id);

    if (!user) {
      throw new ForbiddenException('Usuario no autenticado');
    }

    const isAdmin = Number(user.rol_id) === Role.ADMIN;
    const isOwner = Number(user.id) === targetUserId;

    if (isAdmin || isOwner) {
      return true;
    }

    throw new ForbiddenException('Solo puedes ver tu propia información');
  }
}
