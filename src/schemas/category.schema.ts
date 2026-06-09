// Estrutura base da Categoria para a documentação e respostas
const categorySchema = {
  type: 'object',
  properties: {
    id: { type: 'string', format: 'uuid' },
    name: { type: 'string' },
    icon: { type: 'string', nullable: true },
    color: { type: 'string', nullable: true },
    is_default: { type: 'boolean' },
    workspace_id: { type: 'string', format: 'uuid' },
  },
} as const;

// Parâmetro de ID usado nas rotas GET, PUT e DELETE
const categoryParams = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string', format: 'uuid', description: 'ID único da Categoria' },
  },
} as const;

// --- DEFINIÇÕES DE ROTA ---

// GET /categories
export const getCategorySchema = {
  schema: {
    tags: ['Categories'],
    summary: 'Lista todas as categorias do workspace',
    security: [{ bearerAuth: [] }],
    response: {
      200: { type: 'array', items: categorySchema },
    },
  },
};

// GET /categories/:id
export const getCategoryByIdSchema = {
  schema: {
    tags: ['Categories'],
    summary: 'Busca uma categoria específica pelo ID',
    security: [{ bearerAuth: [] }],
    params: categoryParams,
    response: {
      200: categorySchema,
      404: { type: 'object', properties: { message: { type: 'string' } } },
    },
  },
};

// POST /categories
export const postCategorySchema = {
  schema: {
    tags: ['Categories'],
    summary: 'Cria uma nova categoria vinculada a um workspace',
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      required: ['name', 'workspace_id'], // Agora exige workspace_id em vez de profile_id
      properties: {
        name: { type: 'string' },
        icon: { type: 'string' },
        color: { type: 'string' },
        workspace_id: { type: 'string', format: 'uuid' },
      },
    },
    response: {
      201: categorySchema,
    },
  },
};

// PUT /categories/:id
export const putCategorySchema = {
  schema: {
    tags: ['Categories'],
    summary: 'Atualiza os dados de uma categoria',
    security: [{ bearerAuth: [] }],
    params: categoryParams,
    body: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        icon: { type: 'string' },
        color: { type: 'string' },
      },
    },
    response: {
      200: categorySchema,
    },
  },
};

// DELETE /categories/:id
export const deleteCategorySchema = {
  schema: {
    tags: ['Categories'],
    summary: 'Remove uma categoria permanentemente',
    security: [{ bearerAuth: [] }],
    params: categoryParams,
    response: {
      204: { type: 'null' },
    },
  },
};