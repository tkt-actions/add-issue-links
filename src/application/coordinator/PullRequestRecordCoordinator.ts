import { PullRequestRecordService } from '../service/PullRequestRecordService.js';
import { PullRequestQueryService } from '../service/PullRequestQueryService.js';
import type { Context } from '../../infrastructure/github/Context.js';
import { PullRequest } from './../../domain/pullRequest/PullRequest.js';
import { Resolve } from './../../domain/resolve/Resolve.js';
import { Repository } from './../../domain/repository/Repository.js';
import { LinkStyle } from './../../domain/linkStyle/LinkStyle.js';
import { Position } from '../../domain/position/Position.js';
import { ResolveWord } from '../../domain/pullRequest/pullRequestBody/issueLinkSection/resolveWord/ResolveWord.js';
import { Header } from '../../domain/pullRequest/pullRequestBody/issueLinkSection/header/Header.js';
import { AssignIssueToPullRequestCreator } from '../../domain/assign/AssignIssueToPullRequestCreator.js';
import * as core from '@actions/core';

/**
 * プルリクエストの記録をコーディネートするクラス
 * プルリクエストに関連する操作を調整します
 */
export class PullRequestRecordCoordinator {
  constructor(
    private readonly recordService: PullRequestRecordService,
    private readonly queryService: PullRequestQueryService,
  ) {}

  /**
   * プルリクエストにイシューリンクを追加します
   * @param context - GitHub Actionsのコンテキスト
   * @param issueNumber - イシュー番号
   * @param position - 追加位置
   * @param header - ヘッダー
   * @param resolve - 解決状態
   * @param resolveWord - 解決を示す単語
   * @param repository - リポジトリ
   * @param linkStyle - リンクスタイル
   */
  addIssueLink = async (
    context: Context,
    issueNumber: number,
    position: Position,
    header: Header,
    resolve: Resolve,
    resolveWord: ResolveWord,
    repository: Repository | undefined,
    linkStyle: LinkStyle,
  ): Promise<void> => {
    const pullRequest = await this.queryService.findOne(context);
    await this.addIssueLinkByPullRequest(
      pullRequest,
      issueNumber,
      position,
      header,
      resolve,
      resolveWord,
      repository,
      linkStyle,
    );
  };

  /**
   * プルリクエストにイシューリンクを追加します
   * @param pullRequest - プルリクエスト
   * @param issueNumber - イシュー番号
   * @param position - 追加位置
   * @param header - ヘッダー
   * @param resolve - 解決状態
   * @param resolveWord - 解決を示す単語
   * @param repository - リポジトリ
   * @param linkStyle - リンクスタイル
   */
  addIssueLinkByPullRequest = async (
    pullRequest: PullRequest,
    issueNumber: number,
    position: Position,
    header: Header,
    resolve: Resolve,
    resolveWord: ResolveWord,
    repository: Repository | undefined,
    linkStyle: LinkStyle,
  ): Promise<void> => {
    if (linkStyle.getIsBody())
      await this.recordService.addRelatedIssueNumberToBody(
        pullRequest,
        issueNumber,
        position,
        header,
        resolve,
        resolveWord,
        repository,
      );
    if (linkStyle.getIsComment())
      await this.recordService.addRelatedIssueNumberAsComment(
        pullRequest,
        header,
        issueNumber,
        resolve,
        resolveWord,
        repository,
      );
  };

  /**
   * プルリクエストの作成者をイシューにアサインします
   * @param context - GitHub Actionsのコンテキスト
   * @param issueNumber - イシュー番号
   * @param assign - アサイン設定
   * @param repository - (Optional) アサイン対象リポジトリ
   */
  assignIssueToPullRequestCreator = async (
    context: Context,
    issueNumber: number,
    assign: AssignIssueToPullRequestCreator,
    repository?: Repository,
  ): Promise<void> => {
    const pullRequest = await this.queryService.findOne(context);
    // PRの作成者情報を取得
    const prCreator = context.payload.pull_request?.user?.login;
    core.debug(`PR作成者情報: ${prCreator}`);

    if (!prCreator) {
      core.warning(
        'PR作成者情報が取得できませんでした。アサイン処理をスキップします。',
      );
      return;
    }

    await this.assignIssueToPullRequestCreatorByPullRequest(
      pullRequest,
      issueNumber,
      assign,
      prCreator,
      repository,
    );
  };

  /**
   * プルリクエストの作成者をイシューにアサインします
   * @param pullRequest - プルリクエスト
   * @param issueNumber - イシュー番号
   * @param assign - アサイン設定
   * @param creator - プルリクエスト作成者
   * @param repository - (Optional) アサイン対象リポジトリ
   */
  assignIssueToPullRequestCreatorByPullRequest = async (
    pullRequest: PullRequest,
    issueNumber: number,
    assign: AssignIssueToPullRequestCreator,
    creator: string,
    repository?: Repository,
  ): Promise<void> => {
    await this.recordService.assignIssueToPullRequestCreator(
      pullRequest,
      issueNumber,
      assign,
      creator,
      repository,
    );
  };
}
