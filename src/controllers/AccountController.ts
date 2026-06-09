import type { FastifyRequest, FastifyReply } from 'fastify';
import { AccountRepository } from '../repositories/AccountRepository.js';
import { accounts } from '../generated/prisma/index.js';

export class AccountController {
  private repository = new AccountRepository();

  // GET - Lista todas as contas (ex: Banco, Dinheiro vivo)
  get = async (request: FastifyRequest, reply: FastifyReply) => {
    const result = await this.repository.findAll();
    return reply.status(200).send(result);
  };

  // GET /:id - Busca uma conta específica
  getById = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.findById(id);
    return result ? reply.send(result) : reply.status(404).send({ message: 'Conta não encontrada' });
  };

  // POST - Cria uma nova conta
  post = async (request: FastifyRequest<{ Body: accounts }>, reply: FastifyReply) => {
    const result = await this.repository.create(request.body);
    return reply.status(201).send(result);
  };

  // PUT /:id - Atualiza dados da conta
  put = async (request: FastifyRequest<{ Params: { id: string }, Body: Partial<accounts> }>, reply: FastifyReply) => {
    const { id } = request.params;
    const result = await this.repository.update(id, request.body);
    return reply.send(result);
  };

  // DELETE /:id - Remove a conta
  delete = async (request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
    const { id } = request.params;
    await this.repository.delete(id);
    return reply.status(204).send();
  };
}

export const accountController = new AccountController();