import { transactions } from '../generated/prisma/index.js';
import { prisma } from '../lib/prisma.js';

export class TransactionRepository {
  public async findAll(): Promise<transactions[]> {
    return prisma.transactions.findMany();
  }

  public async findById(id: string): Promise<transactions | null> {
    return prisma.transactions.findUnique({ where: { id } });
  }

  public async create(data: any): Promise<transactions> {
    return prisma.transactions.create({ data });
  }

  public async update(id: string, data: Partial<transactions>): Promise<transactions> {
    return prisma.transactions.update({ where: { id }, data });
  }

  public async delete(id: string): Promise<transactions> {
    return prisma.transactions.delete({ where: { id } });
  }

  async findAllByProfile(profileId: string) {
  return prisma.transactions.findMany({
    where: { profile_id: profileId }
  });
}
}