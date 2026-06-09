import { InvoiceController } from '../controllers/InvoiceController.js';
import { 
  getInvoiceSchema, 
  postInvoiceSchema, 
  putInvoiceSchema, 
  deleteInvoiceSchema 
} from '../schemas/invoice.schema.js';

export async function invoiceRoutes(app: any) {
  const controller = new InvoiceController();

  app.addHook('preHandler', async (request: any) => {
    await request.jwtVerify();
  });

  app.get('/', getInvoiceSchema, controller.get);
  app.post('/', postInvoiceSchema, controller.post);
  app.put('/:id', putInvoiceSchema, controller.put);
  app.delete('/:id', deleteInvoiceSchema, controller.delete);
}