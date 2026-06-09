import { CreditCardController } from '../controllers/CreditCardController.js';
import { 
  getCreditCardSchema, 
  postCreditCardSchema, 
  putCreditCardSchema, 
  deleteCreditCardSchema 
} from '../schemas/creditCard.schema.js';

export async function creditCardRoutes(app: any) {
  const controller = new CreditCardController();

  app.addHook('preHandler', async (request: any, reply: any) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.status(401).send({ message: 'Token inválido ou ausente' });
    }
  });

  app.get('/', getCreditCardSchema, controller.get);

  app.post('/', postCreditCardSchema, controller.post);

  app.put('/:id', putCreditCardSchema, controller.put);

  app.delete('/:id', deleteCreditCardSchema, controller.delete);
}