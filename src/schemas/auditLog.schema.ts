export const auditLogSchema = {
  type: "object",
  properties: {
    id: { type: "string", format: "uuid" },
    table_name: { type: "string" },
    action: { type: "string" },
    occurred_at: { type: "string", format: "date-time" },
  },
};

export const getAuditLogSchema = {
  schema: {
    tags: ["Audit Logs"],
    security: [{ bearerAuth: [] }],
    response: { 200: { type: "array", items: auditLogSchema } },
  },
};
export const postAuditLogSchema = {
  schema: {
    tags: ["Audit Logs"],
    security: [{ bearerAuth: [] }],
    body: {
      type: "object",
      required: ["table_name", "action", "record_id"],
      properties: {
        table_name: { type: "string" },
        action: { type: "string" },
        record_id: { type: "string", format: "uuid" },
      },
    },
    response: { 201: auditLogSchema },
  },
};
