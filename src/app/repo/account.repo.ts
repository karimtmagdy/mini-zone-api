export interface IAccountImpl {
  findById(id: string): Promise<any | null>;
  findByAccountId(id: string): Promise<any | null>;
  findByEmail(email: string): Promise<any | null>;
  create(data: any): Promise<any>;
}
