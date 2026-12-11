import type { ClientSession } from "mongoose";

export interface ITransactionManager {
  run<T>(fn: (session: ClientSession) => Promise<T>): Promise<T>;
}
