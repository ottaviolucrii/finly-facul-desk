

/**User, owner of the acc in the system */

export class User{
    constructor(
        public id: string,
        public name: string,
        public email: string
    ){}
}

//isolate personal data from business data
export class Workspace{
    constructor(
        public id: string,
        public ownerId: string, //fk user
        public type: 'PERSONAL' | 'BUSINESS',
        public taxId: string
    ){}
}

export class Account{
    constructor(
    public id: string,
    public workspaceId: string,
    public name: string,
    public type: 'CHECKING' | 'SAVINGS' | 'INVESTMENT' | 'CREDIT_CARD',
    public balanceCents: bigint
    ){}
}

/**extension for limits and details for credit card */
export class CreditCardDetails {
  constructor(
    public id: string,
    public accountId: string,
    public limitCents: bigint,
    public closingDay: number,
    public dueDay: number
  ) {}
}

/** Classify invoice and receipt*/
export class Category {
  constructor(
    public id: string,
    public workspaceId: string,
    public name: string
  ) {}
}

/** transactions */
export class Transaction {
  constructor(
    public id: string,
    public accountId: string,
    public categoryId: string,
    public amountCents: bigint,
    public description: string,
    public date: Date,
    public status: 'PENDING' | 'POSTED' | 'FAILED' 
  ) {}
}

/** 7. Budget limit*/
export class Budget {
  constructor(
    public id: string,
    public workspaceId: string,
    public categoryId: string,
    public limitCents: bigint,
    public month: Date // Escopo mensal 
  ) {}
}

/** 8. auto generate bills */
export class RecurringTransaction {
  constructor(
    public id: string,
    public workspaceId: string,
    public accountId: string,
    public categoryId: string,
    public amountCents: bigint,
    public frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'
  ) {}
}

/** 9. control your credit card */
export class Invoice {
  constructor(
    public id: string,
    public creditCardDetailsId: string,
    public totalCents: bigint,
    public status: 'OPEN' | 'PAID' | 'OVERDUE'
  ) {}
}

/** 10. security and data integrity */
export class AuditLog {
  constructor(
    public id: string,
    public tableName: string,
    public operation: 'INSERT' | 'UPDATE' | 'DELETE',
    public previousState: string, 
    public timestamp: Date
  ) {}
}