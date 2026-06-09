// Definição do objeto base (usado nas respostas)
const profileSchema = {
  type: 'object',
  properties: {
    id: { type: 'string', format: 'uuid' },
    full_name: { type: 'string' },
    email: { type: 'string' },
  },
} as const;

const profileParams = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string', format: 'uuid', description: 'ID único do perfil (UUID)' },
  },
} as const;

// GET /profiles
export const getProfileSchema = {
  schema: {
    tags: ['Profiles'],
    summary: 'Lista todos os perfis cadastrados',
    security: [{ bearerAuth: [] }],
    response: {
      200: { type: 'array', items: profileSchema },
    },
  },
};

// GET /profiles/:id
export const getProfileByIdSchema = {
  schema: {
    tags: ['Profiles'],
    summary: 'Busca um perfil específico pelo ID',
    security: [{ bearerAuth: [] }],
    params: profileParams,
    response: {
      200: profileSchema,
      404: { type: 'object', properties: { message: { type: 'string' } } },
    },
  },
};


// PUT /profiles/:id
export const putProfileSchema = {
  schema: {
    tags: ['Profiles'],
    summary: 'Atualiza os dados de um perfil',
    security: [{ bearerAuth: [] }],
    params: profileParams,
    body: {
      type: 'object',
      properties: {
        full_name: { type: 'string' },
        email: { type: 'string' },
      },
    },
    response: {
      200: profileSchema,
    },
  },
};

// DELETE /profiles/:id[cite: 3]
export const deleteProfileSchema = {
  schema: {
    tags: ['Profiles'],
    summary: 'Remove um perfil permanentemente',
    security: [{ bearerAuth: [] }],
    params: profileParams,
    response: {
      204: { type: 'null', description: 'Perfil removido com sucesso' },
    },
  },
};