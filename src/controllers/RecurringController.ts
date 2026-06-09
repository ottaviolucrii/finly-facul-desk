import type { FastifyRequest, FastifyReply } from 'fastify';
import { RecurringRepository } from '../repositories/RecurringRepository.js';

export class RecurringController {
  private repository = new RecurringRepository();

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

  delete = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    await this.repository.delete(id);
    return reply.status(204).send();
  };
}