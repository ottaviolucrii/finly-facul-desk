import type { FastifyInstance } from 'fastify';
import { categoryController } from '../controllers/CategoryController.js';
import { 
  getCategorySchema, 
  getCategoryByIdSchema, 
  postCategorySchema, 
  putCategorySchema, 
  deleteCategorySchema 
} from '../schemas/category.schema.js';

export async function categoryRoutes(fastify: FastifyInstance) {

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
  
  // Rota para Listar Todas as Categorias
  fastify.get('/', getCategorySchema, categoryController.get);

  //  Rota para Buscar uma Categoria pelo ID
  fastify.get('/:id', getCategoryByIdSchema, categoryController.getById);

  //  Rota para Criar uma Nova Categoria
  fastify.post('/', postCategorySchema, categoryController.post);

  //  Rota para Atualizar dados da Categoria
  fastify.put('/:id', putCategorySchema, categoryController.put);

  //  Rota para Deletar a Categoria
  fastify.delete('/:id', deleteCategorySchema, categoryController.delete);
}