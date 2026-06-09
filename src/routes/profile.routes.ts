import type { FastifyInstance } from 'fastify';
import { profileController } from '../controllers/ProfileController.js';
import { 
  getProfileSchema, 
  getProfileByIdSchema, 
  putProfileSchema, 
  deleteProfileSchema 
} from '../schemas/profile.schema.js';

export async function profileRoutes(fastify: FastifyInstance) {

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
  
  fastify.get('/', getProfileSchema, profileController.get);

  fastify.get('/:id', getProfileByIdSchema, profileController.getById);

  fastify.put('/:id', putProfileSchema, profileController.put);

  fastify.delete('/:id', deleteProfileSchema, profileController.delete);
}