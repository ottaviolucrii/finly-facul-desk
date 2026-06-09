import type { FastifyRequest, FastifyReply } from 'fastify';
import { CreditCardRepository } from '../repositories/CreditCardRepository.js';

export class CreditCardController {
  private repository = new CreditCardRepository();

  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const profileId = (request.user as any).sub;
    const result = await this.repository.findAllByProfile(profileId);
    return reply.send(result);
  };

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const profileId = (request.user as any).sub;
    const result = await this.repository.create({
      ...request.body as any,
      profile_id: profileId
    });
    return reply.status(201).send(result);
  };

  put = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.update(id, request.body as any);
    return reply.send(result);
  };

  delete = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    await this.repository.delete(id);
    return reply.status(204).send();
  };
}