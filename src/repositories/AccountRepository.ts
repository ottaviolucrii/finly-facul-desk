import { accounts } from '../generated/prisma/index.js';
import { prisma } from '../lib/prisma.js';

export class AccountRepository {
  // Lista todas as contas (ex: Carteira, Banco do Brasil, Nubank)
  public async findAll(): Promise<accounts[]> {
    return prisma.accounts.findMany();
  }

  // Busca uma conta específica pelo ID
  public async findById(id: string): Promise<accounts | null> {
    return prisma.accounts.findUnique({ where: { id } });
  }

  // Cria uma nova conta
  public async create(data: accounts): Promise<accounts> {
    return prisma.accounts.create({ data });
  }

  // Atualiza os dados da conta 
  public async update(id: string, data: Partial<accounts>): Promise<accounts> {
    return prisma.accounts.update({ where: { id }, data });
  }

  // Deleta a conta
  public async delete(id: string): Promise<accounts> {
    return prisma.accounts.delete({ where: { id } });
  }
}