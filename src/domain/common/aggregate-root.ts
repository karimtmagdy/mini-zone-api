type StatusTransitions<TStatus extends string> = Readonly<
  Record<TStatus, readonly TStatus[]>
>;

class InvalidStatusTransitionError extends Error {
  constructor(from: string, to: string) {
    super(`Invalid transition from ${from} to ${to}`);
    this.name = "InvalidStatusTransitionError";
  }
}

class StatusComponent<
  TStatus extends string,
  const TTransitions extends StatusTransitions<TStatus>,
> {
  private current: TStatus;

  constructor(
    status: TStatus,
    private readonly transitions: TTransitions,
  ) {
    this.current = status;
  }

  get status(): TStatus {
    return this.current;
  }

  transition(to: TStatus): void {
    const allowed = this.transitions[this.current];
    if (!allowed?.includes(to)) {
      throw new InvalidStatusTransitionError(this.current, to);
    }
    this.current = to;
  }
}

export interface AggregateRootInit<
  TStatus extends string,
  TTransitions extends StatusTransitions<TStatus>,
> {
  id: string;
  status: TStatus;
  transitions: TTransitions;
  createdAt: Date;
  updatedAt: Date;
  isArchived?: boolean;
  archivedAt?: Date | null;
}

export abstract class AggregateRoot<
  TStatus extends string,
  const TTransitions extends StatusTransitions<TStatus>,
> {
  private readonly statusComponent: StatusComponent<TStatus, TTransitions>;
  private archived: boolean;
  private archivedOn: Date | null;

  readonly id: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  protected constructor(init: AggregateRootInit<TStatus, TTransitions>) {
    this.id = init.id;
    this.createdAt = init.createdAt;
    this.updatedAt = init.updatedAt;
    this.archived = init.isArchived ?? false;
    this.archivedOn = init.archivedAt ?? null;
    this.statusComponent = new StatusComponent(init.status, init.transitions);
  }

  get status(): TStatus {
    return this.statusComponent.status;
  }

  transition(to: TStatus): void {
    this.statusComponent.transition(to);
  }

  get isArchived(): boolean {
    return this.archived;
  }

  set isArchived(value: boolean) {
    this.archived = value;
  }

  get archivedAt(): Date | null {
    return this.archivedOn;
  }

  set archivedAt(value: Date | null) {
    this.archivedOn = value;
  }

  archive(): void {
    this.archived = true;
    this.archivedOn = new Date();
  }

  unarchive(): void {
    this.archived = false;
    this.archivedOn = null;
  }
}
// protected hasActiveRelations = () => this.products > 0;