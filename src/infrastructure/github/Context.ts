import type { context } from '@actions/github';

/**
 * GitHub Actions の実行コンテキストの型。
 * `@actions/github` は `Context` クラスをパッケージの外へ公開していないため、公開されている `context` の型から取る。
 */
export type Context = typeof context;
