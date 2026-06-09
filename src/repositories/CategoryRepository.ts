import { categories } from '../generated/prisma/index.js';
import { prisma } from '../lib/prisma.js';

export class CategoryRepository {
  // Lista todas as categorias cadastradas (ex: Comida, Transporte, Salário)
  public async findAll(): Promise<categories[]> {
    return prisma.categories.findMany();
  }

  // Busca uma categoria específica pelo ID
  public async findById(id: string): Promise<categories | null> {
    return prisma.categories.findUnique({ where: { id } });
  }

  // Cria uma nova categoria
  public async create(data: categories): Promise<categories> {
    return prisma.categories.create({ data });
  }

  // Atualiza os dados da categoria 
  public async update(id: string, data: Partial<categories>): Promise<categories> {
    return prisma.categories.update({ where: { id }, data });
  }

  // Remove a categoria
  public async delete(id: string): Promise<categories> {
    return prisma.categories.delete({ where: { id } });
  }
}