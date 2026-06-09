export const registerSchema = {
  schema: {
    tags: ['Auth'],
    summary: 'Cria uma nova conta (User + Profile)',
    description: 'Rota pública para cadastrar um novo usuário e seu perfil vinculado no Finly.',
    body: {
      type: 'object',
      required: ['full_name', 'email', 'password'],
      properties: {
        full_name: { 
          type: 'string', 
          description: 'Nome completo do usuário' 
        },
        email: { 
          type: 'string', 
          format: 'email', 
          description: 'E-mail acadêmico ou pessoal' 
        },
        password: { 
          type: 'string', 
          minLength: 6, 
          description: 'Senha com no mínimo 6 caracteres' 
        }
      }
    },
    response: {
      201: {
        type: 'object',
        properties: {
          message: { type: 'string' },
          profile_id: { type: 'string', format: 'uuid' }
        }
      },
      400: {
        type: 'object',
        properties: {
          message: { type: 'string' }
        }
      }
    }
  }
};

export const loginSchema = {
  schema: {
    tags: ['Auth'],
    summary: 'Realiza o login e retorna o Token JWT',
    description: 'Gera o token de acesso necessário para as rotas protegidas.',
    body: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string' }
      }
    },
    response: {
      200: {
        type: 'object',
        properties: {
          token: { type: 'string' },
          profile: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              full_name: { type: 'string' }
            }
          }
        }
      },
      401: {
        type: 'object',
        properties: {
          message: { type: 'string' }
        }
      }
    }
  }
};