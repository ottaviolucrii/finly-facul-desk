const params = {
  type: "object",
  properties: { id: { type: "string", format: "uuid" } },
};

export const invoiceSchema = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    account_id: { type: "string", format: "uuid" },
    period_start: { type: "string", format: "date" },
    period_end: { type: "string", format: "date" },
    due_date: { type: "string", format: "date" },
    total_cents: { type: "integer" },
    status: { type: "string", enum: ["open", "paid", "overdue"] },
  },
};

export const getInvoiceSchema = {
  schema: {
    tags: ["Invoices"],
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: invoiceSchema } },
  },
};
export const postInvoiceSchema = {
  schema: {
    tags: ["Invoices"],
    security: [{ bearerAuth: [] }],
    body: {
      type: "object",
      required: ["account_id", "period_start", "period_end", "due_date"],
      properties: invoiceSchema.properties,
    },
    response: { 201: invoiceSchema },
  },
};
export const putInvoiceSchema = {
  schema: {
    tags: ["Invoices"],
    security: [{ bearerAuth: [] }],
    params,
    body: { type: "object", properties: invoiceSchema.properties },
    response: { 200: invoiceSchema },
  },
};
export const deleteInvoiceSchema = {
  schema: {
    tags: ["Invoices"],
    security: [{ bearerAuth: [] }],
    params,
    response: { 204: { type: "null" } },
  },
};
