import { FastifyInstance } from 'fastify';
import { AuthController } from '../controllers/AuthController.js';
import { loginSchema, registerSchema } from '../schemas/auth.schema.js';

export async function authRoutes(app: FastifyInstance) {
  const authController = new AuthController();

  
  app.post('/register', registerSchema, (request, reply) => 
    authController.register(request, reply)
  );

  
  app.post('/login', loginSchema, (request, reply) => 
    authController.login(app, request, reply)
  );
}