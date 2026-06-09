import { RecurringController } from '../controllers/RecurringController.js';
import { 
  getRecurringSchema, 
  postRecurringSchema, 
  deleteRecurringSchema 
} from '../schemas/recurring.schema.js';

export async function recurringRoutes(app: any) {
  const controller = new RecurringController();

  app.addHook('preHandler', async (request: any) => {
    await request.jwtVerify();
  });

  app.get('/', getRecurringSchema, controller.get);
  app.post('/', postRecurringSchema, controller.post);
  app.delete('/:id', deleteRecurringSchema, controller.delete);
}