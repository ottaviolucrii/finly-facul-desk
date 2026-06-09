import { prisma } from '../lib/prisma.js';

export class InvoiceRepository {
  async findAllByProfile(profileId: string) {
    return prisma.credit_card_invoices.findMany({
      where: { profile_id: profileId },
      orderBy: { due_date: 'desc' }
    });
  }

  async findById(id: string) {
    return prisma.credit_card_invoices.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.credit_card_invoices.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.credit_card_invoices.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.credit_card_invoices.delete({ where: { id } });
  }
}