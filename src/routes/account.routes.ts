import type { FastifyInstance } from 'fastify';
import { accountController } from '../controllers/AccountController.js';
import { 
  getAccountSchema, 
  getAccountByIdSchema, 
  postAccountSchema, 
  putAccountSchema, 
  deleteAccountSchema 
} from '../schemas/account.schema.js';

export async function accountRoutes(fastify: FastifyInstance) {

  fastify.addHook('onRequest', async (request, reply) => {
    try {
      // Valida o token JWT enviado no cabeçalho 'Authorization: Bearer <token>'
      await request.jwtVerify();
    } catch (err) {
      // Se o token for inválido ou estiver ausente, bloqueia o acesso aqui
      console.error("ERRO NO JWT:", err);
      return reply.status(401).send({ message: 'Acesso não autorizado.' });
    }
  });
  
  // Rota para Listar Todas
  fastify.get('/', getAccountSchema, accountController.get);

  //  Rota para Buscar por ID
  fastify.get('/:id', getAccountByIdSchema, accountController.getById);

  //  Rota para Criar
  fastify.post('/', postAccountSchema, accountController.post);

  //  Rota para Atualizar
  fastify.put('/:id', putAccountSchema, accountController.put);

  //  Rota para Deletar
  fastify.delete('/:id', deleteAccountSchema, accountController.delete);
}