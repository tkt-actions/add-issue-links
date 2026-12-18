import { jest } from '@jest/globals';

const inputs: Record<string, string> = {
  'repo-token': 'token',
  'branch-prefix': 'issue-',
  'assign-pr-creator-to-issue': 'true',
};

const actualCore = await import('@actions/core');
jest.unstable_mockModule('@actions/core', () => ({
  ...actualCore,
  getInput: jest.fn((name: string) => inputs[name] ?? ''),
  debug: jest.fn(),
  info: jest.fn(),
  warning: jest.fn(),
  setFailed: jest.fn(),
}));

const pulls = {
  get: jest.fn<(params: unknown) => Promise<unknown>>(),
  update: jest.fn<(params: unknown) => Promise<unknown>>(),
};
const issues = {
  createComment: jest.fn<(params: unknown) => Promise<unknown>>(),
  addAssignees: jest.fn<(params: unknown) => Promise<unknown>>(),
};
jest.unstable_mockModule('@actions/github', () => ({
  context: {
    repo: { owner: 'owner', repo: 'repo' },
    issue: { owner: 'owner', repo: 'repo', number: 1 },
    eventName: 'pull_request',
    payload: {
      pull_request: {
        number: 1,
        title: 'title',
        user: { login: 'creator' },
        head: { ref: 'issue-12-fix' },
        base: { ref: 'main' },
      },
    },
  },
  getOctokit: jest.fn(() => ({ rest: { pulls, issues } })),
}));

const core = await import('@actions/core');
const { run } = await import('./run.js');

const pullRequestData = {
  data: {
    title: 'title',
    body: 'body',
    number: 1,
    user: { login: 'creator' },
    base: { repo: { name: 'repo', owner: { login: 'owner' } } },
  },
};

describe('run', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    pulls.get.mockResolvedValue(pullRequestData);
    pulls.update.mockResolvedValue({});
    issues.addAssignees.mockResolvedValue({});
  });

  it('リンクの追加とアサインが終わってから完了を記録する', async () => {
    await run();

    expect(pulls.update).toHaveBeenCalledTimes(1);
    expect(issues.addAssignees).toHaveBeenCalledTimes(1);
    expect(core.info).toHaveBeenCalledWith(
      expect.stringContaining('Added issue #12'),
    );
    expect(core.setFailed).not.toHaveBeenCalled();
  });

  it('PR の更新が失敗したら setFailed で失敗として報告する', async () => {
    const apiError = new Error('Bad credentials');
    pulls.update.mockRejectedValueOnce(apiError);

    await run();

    expect(core.setFailed).toHaveBeenCalledWith(apiError);
    expect(issues.addAssignees).not.toHaveBeenCalled();
    expect(core.info).not.toHaveBeenCalledWith(
      expect.stringContaining('Added issue #12'),
    );
  });

  it('PR の取得が失敗したら setFailed で失敗として報告する', async () => {
    const apiError = new Error('Not Found');
    pulls.get.mockRejectedValue(apiError);

    await run();

    expect(core.setFailed).toHaveBeenCalledWith(apiError);
  });
});
