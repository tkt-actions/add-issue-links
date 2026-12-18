import { jest } from '@jest/globals';
import { PullRequestRecordCoordinator } from './PullRequestRecordCoordinator.js';
import { PullRequestRecordService } from '../service/PullRequestRecordService.js';
import { PullRequestQueryService } from '../service/PullRequestQueryService.js';
import type { Context } from '../../infrastructure/github/Context.js';
import { PullRequest } from '../../domain/pullRequest/PullRequest.js';
import { PullRequestBody } from '../../domain/pullRequest/pullRequestBody/PullRequestBody.js';
import { Header } from '../../domain/pullRequest/pullRequestBody/issueLinkSection/header/Header.js';
import { Resolve } from '../../domain/resolve/Resolve.js';
import { ResolveWord } from '../../domain/pullRequest/pullRequestBody/issueLinkSection/resolveWord/ResolveWord.js';
import { Position } from '../../domain/position/Position.js';
import { LinkStyle } from '../../domain/linkStyle/LinkStyle.js';
import { AssignIssueToPullRequestCreator } from '../../domain/assign/AssignIssueToPullRequestCreator.js';
import { PullRequestRepository } from '../repository/PullRequestRepository.js';
import { Repository } from '../../domain/repository/Repository.js';

describe('PullRequestRecordCoordinator', () => {
  const mockRepository: PullRequestRepository = {
    update: jest.fn<PullRequestRepository['update']>(),
    get: jest.fn<PullRequestRepository['get']>(),
    createComment: jest.fn<PullRequestRepository['createComment']>(),
    assignIssueToUser: jest.fn<PullRequestRepository['assignIssueToUser']>(),
    createPlainTextComment:
      jest.fn<PullRequestRepository['createPlainTextComment']>(),
  };

  const mockRecordService = new PullRequestRecordService(mockRepository);
  jest.spyOn(mockRecordService, 'addRelatedIssueNumberAsComment');
  jest.spyOn(mockRecordService, 'addRelatedIssueNumberToBody');
  jest.spyOn(mockRecordService, 'assignIssueToPullRequestCreator');

  const mockQueryService = new PullRequestQueryService(mockRepository);
  jest.spyOn(mockQueryService, 'findOne');

  const otherRepository = new Repository('other-owner', 'other-repo');

  const pullRequest = new PullRequest(
    'title',
    new PullRequestBody('body'),
    1,
    'owner',
    'repo',
  );

  const context = {
    repo: {
      owner: 'owner',
      repo: 'repo',
    },
    issue: {
      number: 1,
    },
    payload: {
      pull_request: {
        user: {
          login: 'username',
        },
      },
    },
  } as unknown as Context;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(mockQueryService.findOne).mockResolvedValue(pullRequest);
  });

  describe('addIssueLink', () => {
    it('プルリクエストにイシューリンクを追加する', async () => {
      const coordinator = new PullRequestRecordCoordinator(
        mockRecordService,
        mockQueryService,
      );
      const issueNumber = 1;
      const position = Position.bottom();
      const header = new Header('# Related Issue');
      const resolve = Resolve.false();
      const resolveWord = new ResolveWord();
      const repository = undefined;
      const linkStyle = LinkStyle.body();

      await coordinator.addIssueLink(
        context,
        issueNumber,
        position,
        header,
        resolve,
        resolveWord,
        repository,
        linkStyle,
      );

      expect(mockQueryService.findOne).toHaveBeenCalledWith(context);
      expect(
        mockRecordService.addRelatedIssueNumberToBody,
      ).toHaveBeenCalledWith(
        pullRequest,
        issueNumber,
        position,
        header,
        resolve,
        resolveWord,
        repository,
      );
    });
  });

  describe('assignIssueToPullRequestCreator', () => {
    it('プルリクエストの作成者をイシューにアサインする', async () => {
      const coordinator = new PullRequestRecordCoordinator(
        mockRecordService,
        mockQueryService,
      );
      const issueNumber = 1;
      const assign = AssignIssueToPullRequestCreator.true();

      await coordinator.assignIssueToPullRequestCreator(
        context,
        issueNumber,
        assign,
      );

      expect(mockQueryService.findOne).toHaveBeenCalledWith(context);
      expect(
        mockRecordService.assignIssueToPullRequestCreator,
      ).toHaveBeenCalledWith(
        pullRequest,
        issueNumber,
        assign,
        'username',
        undefined,
      );
    });

    it('プルリクエストの作成者を指定されたリポジトリのイシューにアサインする', async () => {
      const coordinator = new PullRequestRecordCoordinator(
        mockRecordService,
        mockQueryService,
      );
      const issueNumber = 1;
      const assign = AssignIssueToPullRequestCreator.true();

      await coordinator.assignIssueToPullRequestCreator(
        context,
        issueNumber,
        assign,
        otherRepository,
      );

      expect(mockQueryService.findOne).toHaveBeenCalledWith(context);
      expect(
        mockRecordService.assignIssueToPullRequestCreator,
      ).toHaveBeenCalledWith(
        pullRequest,
        issueNumber,
        assign,
        'username',
        otherRepository,
      );
    });
  });
});
