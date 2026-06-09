const accountSchema = {
  type: 'object',
  properties: {
    id: { type: 'string', format: 'uuid' },
    name: { type: 'string' },
    type: { type: 'string' }, // CHECKING, SAVINGS,
    balance_cents: { type: 'integer' },
    workspace_id: { type: 'string', format: 'uuid' },
  },
} as const;

export const postAccountSchema = {
  schema: {
    tags: ['Accounts'],
    summary: 'Cria uma nova conta bancária',
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      required: ['name', 'type', 'balance_cents', 'workspace_id'],
      properties: {
        name: { type: 'string' },
        type: { type: 'string' },
        balance_cents: { type: 'integer' },
        workspace_id: { type: 'string', format: 'uuid' },
      },
    },
    response: {
      201: accountSchema,
    },
  },
};

// Parâmetro de ID para a URL
const accountParams = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string', format: 'uuid' }
  }
} as const;

// GET /accounts/
export const getAccountSchema = {
  schema: {
    tags: ['Accounts'],
    summary: 'Lista todas as contas',
    security: [{ bearerAuth: [] }],
    response: {
      200: { type: 'array', items: accountSchema },
    },
  },
};

// GET /accounts/:id
export const getAccountByIdSchema = {
  schema: {
    tags: ['Accounts'],
    summary: 'Busca uma conta pelo ID',
    security: [{ bearerAuth: [] }],
    params: accountParams,
    response: {
      200: accountSchema,
      404: { type: 'object', properties: { message: { type: 'string' } } }
    },
  },
};

// PUT /accounts/:id
export const putAccountSchema = {
  schema: {
    tags: ['Accounts'],
    summary: 'Atualiza dados da conta',
    security: [{ bearerAuth: [] }],
    params: accountParams,
    body: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        type: { type: 'string' }
      },
    },
    response: {
      200: accountSchema,
    },
  },
};

// DELETE /accounts/:id
export const deleteAccountSchema = {
  schema: {
    tags: ['Accounts'],
    summary: 'Remove uma conta',
    security: [{ bearerAuth: [] }],
    params: accountParams,
    response: {
      204: { type: 'null' },
    },
  },
};