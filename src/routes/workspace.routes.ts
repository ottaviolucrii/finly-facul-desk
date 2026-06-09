import type { FastifyInstance } from 'fastify';
import { workspaceController } from '../controllers/WorkspaceController.js';
import { 
  getWorkspaceSchema, 
  getWorkspaceByIdSchema, 
  postWorkspaceSchema, 
  putWorkspaceSchema, 
  deleteWorkspaceSchema 
} from '../schemas/workspace.schema.js';

export async function workspaceRoutes(fastify: FastifyInstance) {
  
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
  fastify.get('/', getWorkspaceSchema, workspaceController.get);

  fastify.get('/:id', getWorkspaceByIdSchema, workspaceController.getById);

  fastify.post('/', postWorkspaceSchema, workspaceController.post);

  fastify.put('/:id', putWorkspaceSchema, workspaceController.put);

  fastify.delete('/:id', deleteWorkspaceSchema, workspaceController.delete);
}