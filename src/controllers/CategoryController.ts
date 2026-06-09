import type { FastifyRequest, FastifyReply } from 'fastify';
import { CategoryRepository } from '../repositories/CategoryRepository.js';
import { categories } from '../generated/prisma/index.js';

export class CategoryController {
  private repository = new CategoryRepository();

  // GET - Lista todas as categorias
  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const result = await this.repository.findAll();
    return reply.status(200).send(result);
  };

  // GET /:id - Busca uma categoria específica
  getById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.findById(id);
    return result ? reply.send(result) : reply.status(404).send({ message: 'Categoria não encontrada' });
  };

  // POST - Cria uma nova categoria (ex: 'Lazer')
  post = async (request: FastifyRequest<{ Body: categories }>, reply: FastifyReply) => {
    const result = await this.repository.create(request.body);
    return reply.status(201).send(result);
  };

  // PUT /:id - Atualiza dados da categoria
  put = async (request: FastifyRequest<{ Params: { id: string }, Body: Partial<categories> }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.update(id, request.body);
    return reply.send(result);
  };

  // DELETE /:id - Remove a categoria
  delete = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    await this.repository.delete(id);
    return reply.status(204).send();
  };
}

export const categoryController = new CategoryController();