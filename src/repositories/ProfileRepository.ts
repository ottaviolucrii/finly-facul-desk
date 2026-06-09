import { randomUUID } from 'node:crypto';
import { prisma } from '../lib/prisma.js';
import { profiles } from '../generated/prisma/index.js';

export class ProfileRepository {
  
   //Lista todos os perfis cadastrados no sistema.
   
  public async findAll(): Promise<profiles[]> {
    return prisma.profiles.findMany();
  }

  
   //Busca um perfil específico pelo seu ID (UUID).
   
  public async findById(id: string): Promise<profiles | null> {
    return prisma.profiles.findUnique({ 
      where: { id } 
    });
  }


  
   //Atualiza os dados de um perfil existente.
   
  public async update(id: string, data: Partial<profiles>): Promise<profiles> {
    return prisma.profiles.update({ 
      where: { id }, 
      data 
    });
  }


//Remove um perfil do banco de dados.
   
   
  public async delete(id: string): Promise<profiles> {
    return prisma.profiles.delete({ 
      where: { id } 
    });
  }
}