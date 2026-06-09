const params = {
  type: "object",
  properties: { id: { type: "string", format: "uuid" } },
};

export const recurringSchema = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    description: { type: "string" },
    amount_cents: { type: "integer" },
    frequency: { type: "string" },
    account_id: { type: "string", format: "uuid" },
  },
};

export const getRecurringSchema = {
  schema: {
    tags: ["Recurring"],
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: recurringSchema } },
  },
};
export const postRecurringSchema = {
  schema: {
    tags: ["Recurring"],
    security: [{ bearerAuth: [] }],
    body: {
      type: "object",
      required: ["description", "amount_cents", "frequency", "account_id"],
      properties: recurringSchema.properties,
    },
    response: { 201: recurringSchema },
  },
};
export const deleteRecurringSchema = {
  schema: {
    tags: ["Recurring"],
    security: [{ bearerAuth: [] }],
    params,
    response: { 204: { type: "null" } },
  },
};
