import { prisma } from '../lib/prisma.js';

export class AuditLogRepository {
  // Busca logs de ações feitas pelo usuário logado
  async findAllByProfile(profileId: string) {
    return prisma.audit_logs.findMany({
      where: { changed_by: profileId },
      orderBy: { occurred_at: 'desc' }
    });
  }

  async create(data: any) {
    return prisma.audit_logs.create({ data });
  }
}