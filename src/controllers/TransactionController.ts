import type { FastifyRequest, FastifyReply } from 'fastify';
import { TransactionRepository } from '../repositories/TransactionRepository.js';

export class TransactionController {
  //  Instanciamos o repositório
  private repository = new TransactionRepository();

  get = async (request: FastifyRequest, reply: FastifyReply) => {
    // Usa o 'as any' ou a tipagem do arquivo .d.ts acima
    const profileId = (request.user as any).sub;
    
    
    const result = await this.repository.findAllByProfile(profileId); 
    return reply.status(200).send(result);
  };

  getById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    const profileId = (request.user as any).sub;

    const result = await this.repository.findById(id);

    if (result && result.profile_id !== profileId) {
      return reply.status(403).send({ message: 'Acesso negado a esta transação.' });
    }

    return result ? reply.send(result) : reply.status(404).send({ message: 'Não encontrada' });
  };

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const profileId = (request.user as any).sub;
    const body = request.body as any; 

    //  Mescla os dados garantindo o profile_id correto
    const result = await this.repository.create({
      ...body,
      profile_id: profileId
    });

    return reply.status(201).send(result);
  };

  put = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    const body = request.body as any;
    
    const result = await this.repository.update(id, body);
    return reply.send(result);
  };

  delete = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    await this.repository.delete(id);
    return reply.status(204).send();
  };
}

export const transactionController = new TransactionController();