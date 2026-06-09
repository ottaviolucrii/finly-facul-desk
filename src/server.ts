import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import { profileRoutes } from './routes/profile.routes.js';
import { transactionRoutes } from './routes/transaction.routes.js';
import { accountRoutes } from './routes/account.routes.js';
import { categoryRoutes } from './routes/category.routes.js';
import { workspaceRoutes } from './routes/workspace.routes.js';
import jwt from '@fastify/jwt';
import { authRoutes } from './routes/auth.routes.js';
import { creditCardRoutes } from './routes/creditCard.routes.js';
import { invoiceRoutes } from './routes/invoice.routes.js';
import { recurringRoutes } from './routes/recurring.routes.js';
import { auditLogRoutes } from './routes/auditLog.routes.js';


// Correção para o erro de BigInt no JSON (Essencial para o Finly)
(BigInt.prototype as any).toJSON = function () { 
  return this.toString(); 
};

const app = Fastify({ logger: true });

// Configuração do CORS
await app.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
});

//  Configuração do Swagger (Documentação OpenAPI)
await app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Finly API - UNIFEI',
      description: 'Documentação do backend Finly para a Entrega 5 (Swagger + CRUDs)',
      version: '1.0.0',
    },
    servers: [{ url: 'http://localhost:3000' }],
    components: {
      securitySchemes: {
        bearerAuth: { //Prepara o Swagger para receber o Token JWT
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
});

// configuração da Interface Visual do Swagger
await app.register(fastifySwaggerUi, {
  routePrefix: '/docs', 
});

app.register(jwt, {
  secret: 'finly' 
});

// registro das Rotas
app.register(authRoutes);
app.register(profileRoutes, { prefix: '/profiles' });
app.register(workspaceRoutes, { prefix: '/workspaces' });
app.register(transactionRoutes, { prefix: '/transactions' });
app.register(accountRoutes, { prefix: '/accounts' });
app.register(categoryRoutes, { prefix: '/categories' });
app.register(creditCardRoutes, { prefix: '/credit-cards' });
app.register(invoiceRoutes, { prefix: '/invoices' });         
app.register(recurringRoutes, { prefix: '/recurring' });       
app.register(auditLogRoutes, { prefix: '/audit-logs' });

// Inicialização do Servidor
const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log('🚀 Server running on http://localhost:3000');
    console.log('📖 Swagger docs available at http://localhost:3000/docs');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();