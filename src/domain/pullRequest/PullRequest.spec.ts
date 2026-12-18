import { PullRequest } from './PullRequest.js';
import { PullRequestBody } from './pullRequestBody/PullRequestBody.js';
import { Position } from '../position/Position.js';
import { IssueLink } from './pullRequestBody/issueLinkSection/issueLink/IssueLinkText.js';
import { Resolve } from '../resolve/Resolve.js';
import { IssueLinkSection } from './pullRequestBody/issueLinkSection/IssueLinkSection.js';
import { Repository } from '../repository/Repository.js';
import { ResolveWord } from './pullRequestBody/issueLinkSection/resolveWord/ResolveWord.js';
import { Header } from './pullRequestBody/issueLinkSection/header/Header.js';

describe('PullRequest', () => {
  describe('bottom', () => {
    it('into bottom', () => {
      const pr = new PullRequest(
        'title',
        new PullRequestBody('some description'),
        3,
        'tktcorporation',
        'pr-action',
      );
      pr.body.addRelatedIssueSection(
        new IssueLinkSection(
          [
            new IssueLink(
              12,
              Resolve.true(),
              new ResolveWord(),
              Repository.build('owner/sample'),
            ),
          ],
          new Header('# Related Issue'),
        ),
        Position.bottom(),
      );
      expect(pr.body.value).toBe(
        `some description\n\n# Related Issue\n\n- Resolve owner/sample#12`,
      );
    });
    it('into bottom of blank', () => {
      const pr = new PullRequest(
        'title',
        new PullRequestBody(''),
        3,
        'tktcorporation',
        'pr-action',
      );
      pr.body.addRelatedIssueSection(
        new IssueLinkSection(
          [
            new IssueLink(
              12,
              Resolve.true(),
              new ResolveWord('fixed'),
              Repository.build('owner/sample'),
            ),
          ],
          new Header('# Related Issue'),
        ),
        Position.bottom(),
      );
      expect(pr.body.value).toBe(`# Related Issue\n\n- fixed owner/sample#12`);
    });
    it('into bottom of null', () => {
      const pr = new PullRequest(
        'title',
        new PullRequestBody(null),
        3,
        'tktcorporation',
        'pr-action',
      );
      pr.body.addRelatedIssueSection(
        new IssueLinkSection(
          [
            new IssueLink(
              12,
              Resolve.true(),
              new ResolveWord(''),
              Repository.build('owner/sample'),
            ),
          ],
          new Header('# Related Issue'),
        ),
        Position.bottom(),
      );
      expect(pr.body.value).toBe(`# Related Issue\n\n-  owner/sample#12`);
    });
  });
  describe('top', () => {
    it('into top', () => {
      const pr = new PullRequest(
        'title',
        new PullRequestBody('some description'),
        3,
        'tktcorporation',
        'pr-action',
      );
      pr.body.addRelatedIssueSection(
        new IssueLinkSection(
          [
            new IssueLink(
              12,
              Resolve.true(),
              new ResolveWord(undefined),
              Repository.build('owner/sample'),
            ),
          ],
          new Header('# Related Issue'),
        ),
        Position.top(),
      );
      expect(pr.body.value).toBe(
        `# Related Issue\n\n- Resolve owner/sample#12\n\nsome description`,
      );
    });
    it('into top of blank', () => {
      const pr = new PullRequest(
        'title',
        new PullRequestBody(''),
        3,
        'tktcorporation',
        'pr-action',
      );
      pr.body.addRelatedIssueSection(
        new IssueLinkSection(
          [
            new IssueLink(
              12,
              Resolve.true(),
              new ResolveWord('release:'),
              Repository.build('owner/sample'),
            ),
          ],
          new Header('# Related Issue'),
        ),
        Position.top(),
      );
      expect(pr.body.value).toBe(
        `# Related Issue\n\n- release: owner/sample#12`,
      );
    });
    it('into top of null', () => {
      const pr = new PullRequest(
        'title',
        new PullRequestBody(null),
        3,
        'tktcorporation',
        'pr-action',
      );
      pr.body.addRelatedIssueSection(
        new IssueLinkSection(
          [
            new IssueLink(
              12,
              Resolve.true(),
              new ResolveWord(),
              Repository.build('owner/sample'),
            ),
          ],
          new Header('# Related Issue'),
        ),
        Position.top(),
      );
      expect(pr.body.value).toBe(
        `# Related Issue\n\n- Resolve owner/sample#12`,
      );
    });
  });
});
