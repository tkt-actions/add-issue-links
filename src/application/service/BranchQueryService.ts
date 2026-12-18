import { Branch } from './../../domain/Branch.js';
import type { Context } from '../../infrastructure/github/Context.js';

export class BranchQueryService {
  constructor(private readonly context: Context) {}
  getBranch = (): Branch => {
    const branchName = this.context.payload.pull_request?.head.ref;
    return new Branch(branchName);
  };
}
