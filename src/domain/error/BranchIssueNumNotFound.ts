import { BaseError } from './BaseError.js';

export class BranchIssueNumNotFound extends BaseError {
  constructor(e?: string) {
    super(e);
  }
}
