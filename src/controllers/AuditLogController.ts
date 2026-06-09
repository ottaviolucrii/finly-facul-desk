import type { FastifyRequest, FastifyReply } from 'fastify';
import { AuditLogRepository } from '../repositories/AuditLogRepository.js';

export class AuditLogController {
  private repository = new AuditLogRepository();

  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const profileId = (request.user as any).sub;
    const result = await this.repository.findAllByProfile(profileId);
    return reply.send(result);
  };

  post = async (request: FastifyRequest, reply: FastifyReply) => {
    const profileId = (request.user as any).sub;
    const result = await this.repository.create({
      ...request.body as any,
      changed_by: profileId
    });
    return reply.status(201).send(result);
  };
}