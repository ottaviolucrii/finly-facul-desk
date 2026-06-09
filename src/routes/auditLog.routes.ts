import { AuditLogController } from '../controllers/AuditLogController.js';
import { 
  getAuditLogSchema, 
  postAuditLogSchema 
} from '../schemas/auditLog.schema.js';

export async function auditLogRoutes(app: any) {
  const controller = new AuditLogController();

  app.addHook('preHandler', async (request: any) => {
    await request.jwtVerify();
  });

  app.get('/', getAuditLogSchema, controller.get);
  app.post('/', postAuditLogSchema, controller.post);
}