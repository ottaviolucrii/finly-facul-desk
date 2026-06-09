// Estrutura base do Workspace para a documentação
const workspaceSchema = {
  type: 'object',
  properties: {
    id: { type: 'string', format: 'uuid' },
    name: { type: 'string' },
    owner_id: { type: 'string', format: 'uuid' }, // ID do Perfil que criou o workspace
    tax_id: { type: 'string', examples: ['123.456.789-00'] },
  },
} as const;

// Parâmetro de ID usado nas rotas GET, PUT e DELETE
const workspaceParams = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string', format: 'uuid', description: 'ID único do Workspace' },
  },
} as const;

// --- DEFINIÇÕES DE ROTA ---

// GET /workspaces
export const getWorkspaceSchema = {
  schema: {
    tags: ['Workspaces'],
    summary: 'Lista todos os workspaces cadastrados',
    security: [{ bearerAuth: [] }],
    response: {
      200: { type: 'array', items: workspaceSchema },
    },
  },
};

// GET /workspaces/:id
export const getWorkspaceByIdSchema = {
  schema: {
    tags: ['Workspaces'],
    summary: 'Busca um workspace específico pelo ID',
    security: [{ bearerAuth: [] }],
    params: workspaceParams,
    response: {
      200: workspaceSchema,
      404: { type: 'object', properties: { message: { type: 'string' } } },
    },
  },
};

// POST /workspaces
export const postWorkspaceSchema = {
  schema: {
    tags: ['Workspaces'],
    summary: 'Cria um novo workspace',
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      required: ['name', 'owner_id','tax_id'],
      properties: {
        name: { type: 'string' },
        owner_id: { type: 'string', format: 'uuid' },
        tax_id: { type: 'string', examples: ['123.456.789-00'] }
      },
    },
    response: {
      201: workspaceSchema,
    },
  },
};

// PUT /workspaces/:id
export const putWorkspaceSchema = {
  schema: {
    tags: ['Workspaces'],
    summary: 'Atualiza o nome do workspace',
    security: [{ bearerAuth: [] }],
    params: workspaceParams,
    body: {
      type: 'object',
      properties: {
        name: { type: 'string' },
      },
    },
    response: {
      200: workspaceSchema,
    },
  },
};

// DELETE /workspaces/:id
export const deleteWorkspaceSchema = {
  schema: {
    tags: ['Workspaces'],
    summary: 'Remove um workspace permanentemente',
    security: [{ bearerAuth: [] }],
    params: workspaceParams,
    response: {
      204: { type: 'null' },
    },
  },
};