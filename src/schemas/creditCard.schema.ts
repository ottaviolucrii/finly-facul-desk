const params = {
  type: "object",
  properties: { id: { type: "string", format: "uuid" } },
};

export const creditCardSchema = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    account_id: { type: "string", format: "uuid" },
    limit_cents: { type: "integer", examples: [500000] },
    closing_day: { type: "integer", examples: [10] },
  },
};

export const getCreditCardSchema = {
  schema: {
    tags: ["Credit Card"],
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: creditCardSchema } },
  },
};
export const postCreditCardSchema = {
  schema: {
    tags: ["Credit Card"],
    security: [{ bearerAuth: [] }],
    body: {
      type: "object",
      required: ["account_id", "limit_cents", "closing_day"],
      properties: creditCardSchema.properties,
    },
    response: { 201: creditCardSchema },
  },
};
export const putCreditCardSchema = {
  schema: {
    tags: ["Credit Card"],
    security: [{ bearerAuth: [] }],
    params,
    body: { type: "object", properties: creditCardSchema.properties },
    response: { 200: creditCardSchema },
  },
};
export const deleteCreditCardSchema = {
  schema: {
    tags: ["Credit Card"],
    security: [{ bearerAuth: [] }],
    params,
    response: { 204: { type: "null" } },
  },
};
