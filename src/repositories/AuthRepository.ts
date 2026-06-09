import { prisma } from '../lib/prisma.js';
import { randomUUID } from 'node:crypto';

export class AuthRepository {
  public async findByEmail(email: string) {
    return prisma.users.findUnique({
      where: { email },
      include: { profiles: true }
    });
  }

  public async createAccount(data: any) {
    return prisma.$transaction(async (tx) => {
      //  Gera UM único ID para ambos
      const sharedId = randomUUID();

      // Cria o User
      const user = await tx.users.create({
        data: {
          id: sharedId, 
          email: data.email,
          encrypted_password: data.password,
        }
      });

      // ria o Profile usando o MESMO ID do User
      const profile = await tx.profiles.create({
        data: {
          id: sharedId, // O id aqui faz o papel de vínculo
          full_name: data.full_name,
          email: data.email //  salvar o e-mail no perfil também
        }
      });

      return { user, profile };
    });
  }
}