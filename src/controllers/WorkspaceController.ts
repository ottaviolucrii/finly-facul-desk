import type { FastifyRequest, FastifyReply } from 'fastify';
import { WorkspaceRepository } from '../repositories/WorkspaceRepository.js';
import { workspaces } from '../generated/prisma/index.js';

export class WorkspaceController {
  private repository = new WorkspaceRepository();

  // GET - Lista todos os workspaces 
  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const result = await this.repository.findAll();
    return reply.status(200).send(result);
  };

  // GET /:id - Busca um workspace específico pelo ID
  getById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.findById(id);
    return result ? reply.send(result) : reply.status(404).send({ message: 'Workspace não encontrado' });
  };

  // POST - Cria um novo workspace
  post = async (request: FastifyRequest<{ Body: workspaces }>, reply: FastifyReply) => {
    const result = await this.repository.create(request.body);
    return reply.status(201).send(result);
  };

  // PUT /:id - Atualiza o nome ou configurações do workspace
  put = async (request: FastifyRequest<{ Params: { id: string }, Body: Partial<workspaces> }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.update(id, request.body);
    return reply.send(result);
  };

  // DELETE /:id - Remove o workspace
  delete = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    await this.repository.delete(id);
    return reply.status(204).send();
  };
}

export const workspaceController = new WorkspaceController();