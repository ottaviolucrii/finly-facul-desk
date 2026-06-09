import { workspaces } from '../generated/prisma/index.js';
import { prisma } from '../lib/prisma.js';

export class WorkspaceRepository {
  // Lista todos os workspaces (ex: Pessoal, Trabalho, Conjunto)
  public async findAll(): Promise<workspaces[]> {
    return prisma.workspaces.findMany();
  }

  // Busca um workspace específico pelo ID
  public async findById(id: string): Promise<workspaces | null> {
    return prisma.workspaces.findUnique({ where: { id } });
  }

  // Cria um novo workspace
  public async create(data: workspaces): Promise<workspaces> {
    return prisma.workspaces.create({ data });
  }

  // Atualiza os dados do workspace 
  public async update(id: string, data: Partial<workspaces>): Promise<workspaces> {
    return prisma.workspaces.update({ where: { id }, data });
  }

  // Remove o workspace
  public async delete(id: string): Promise<workspaces> {
    return prisma.workspaces.delete({ where: { id } });
  }
}