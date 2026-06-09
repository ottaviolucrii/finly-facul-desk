import { prisma } from '../lib/prisma.js';

export class RecurringRepository {
  async findAllByProfile(profileId: string) {
    return prisma.recurring_transactions.findMany({
      where: { profile_id: profileId }
    });
  }

  async create(data: any) {
    return prisma.recurring_transactions.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.recurring_transactions.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.recurring_transactions.delete({ where: { id } });
  }
}