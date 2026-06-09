import type { FastifyInstance } from 'fastify';
import { transactionController } from '../controllers/TransactionController.js';
import { 
  getTransactionSchema, 
  getTransactionByIdSchema,
  postTransactionSchema,
  putTransactionSchema,
  deleteTransactionSchema 
} from '../schemas/transaction.schema.js';



export async function transactionRoutes(fastify: FastifyInstance) {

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

  fastify.get('/', getTransactionSchema, transactionController.get);
  fastify.get('/:id', getTransactionByIdSchema, transactionController.getById);
  fastify.post('/', postTransactionSchema, transactionController.post);
  fastify.put('/:id', putTransactionSchema, transactionController.put);
  fastify.delete('/:id', deleteTransactionSchema, transactionController.delete);
}