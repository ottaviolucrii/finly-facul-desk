import { prisma } from '../lib/prisma.js';

export class CreditCardRepository {
  async findAllByProfile(profileId: string) {
    return prisma.credit_card_details.findMany({
      where: { profile_id: profileId }
    });
  }

  async findById(id: string) {
    return prisma.credit_card_details.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.credit_card_details.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.credit_card_details.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.credit_card_details.delete({ where: { id } });
  }
}