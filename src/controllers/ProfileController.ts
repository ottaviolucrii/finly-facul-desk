// src/controllers/ProfileController.ts
import type { FastifyRequest, FastifyReply } from 'fastify';
import { ProfileRepository } from '../repositories/ProfileRepository.js';
import { profiles } from '../generated/prisma';

export class ProfileController {
  private repository = new ProfileRepository();

  // Listar todos
  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const result = await this.repository.findAll();
    return reply.status(200).send(result);
  };

  // Buscar por ID
  getById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.findById(id);
    return result ? reply.send(result) : reply.status(404).send({ message: 'Não encontrado' });
  };

  // Atualizar
  put = async (request: FastifyRequest<{ Params: { id: string }, Body: Partial<profiles> }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.update(id, request.body);
    return reply.send(result);
  };

  // Deletar
  delete = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    await this.repository.delete(id);
    return reply.status(204).send();
  };
}

export const profileController = new ProfileController();