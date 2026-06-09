const params = {
  type: 'object',
  properties: {
    id: { type: 'string', format: 'uuid' }
  }
};

// Modelo base da transação para respostas
export const transactionSchema = {
  type: 'object',
  properties: {
    id: { type: 'string', format: 'uuid' },
    description: { type: 'string', examples: ['Compra no Mercado'] },
    amount_cents: { type: 'integer', examples: [5000] },
    type: { type: 'string', enum: ['income', 'expense'] },
    account_id: { type: 'string', format: 'uuid' },
    category_id: { type: 'string', format: 'uuid' },
    profile_id: { type: 'string', format: 'uuid' },
    occurred_at: { type: 'string', format: 'date-time' }
  }
};

// Schema para o POST (Criação)
export const postTransactionSchema = {
  schema: {
    tags: ['Transactions'],
    summary: 'Cria uma nova transação',
    security: [{ bearerAuth: [] }],
    body: {
      type: 'object',
      required: ['description', 'amount_cents', 'type', 'account_id', 'category_id', 'profile_id', 'occurred_at'],
      properties: {
        description: { type: 'string' },
        amount_cents: { type: 'integer' },
        type: { type: 'string', enum: ['income', 'expense'] },
        account_id: { type: 'string', format: 'uuid' },
        category_id: { type: 'string', format: 'uuid' },
        profile_id: { type: 'string', format: 'uuid' },
        occurred_at: { type: 'string', format: 'date-time' }
      }
    },
    response: {
      201: transactionSchema
    }
  }
};

// Schema para o GET (Listagem)
export const getTransactionSchema = {
  schema: {
    tags: ['Transactions'],
    summary: 'Lista todas as transações do perfil',
    security: [{ bearerAuth: [] }],
    response: {
      200: {
        type: 'array',
        items: transactionSchema
      }
    }
  }
};

// Schema para buscar por ID
export const getTransactionByIdSchema = {
  schema: {
    tags: ['Transactions'],
    summary: 'Busca uma transação específica pelo ID',
    security: [{ bearerAuth: [] }],
    params,
    response: {
      200: transactionSchema
    }
  }
};

// Schema para o PUT (Atualização)
export const putTransactionSchema = {
  schema: {
    tags: ['Transactions'],
    summary: 'Atualiza uma transação existente',
    security: [{ bearerAuth: [] }],
    params,
    body: {
      type: 'object',
      properties: {
        description: { type: 'string' },
        amount_cents: { type: 'integer' },
        type: { type: 'string', enum: ['income', 'expense'] },
        category_id: { type: 'string', format: 'uuid' },
        occurred_at: { type: 'string', format: 'date-time' }
      }
    },
    response: {
      200: transactionSchema
    }
  }
};

// Schema para o DELETE
export const deleteTransactionSchema = {
  schema: {
    tags: ['Transactions'],
    summary: 'Remove uma transação',
    security: [{ bearerAuth: [] }],
    params,
    response: {
      204: { type: 'null', description: 'Transação removida com sucesso' }
    }
  }
};