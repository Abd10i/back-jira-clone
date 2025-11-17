export class CreateIssueDto {
  readonly title: string;
  readonly description?: string;
  readonly project: string;
  readonly assignee?: string;
  readonly priority?: string;
}
