export interface PipelineStageNode {
  readonly step: number;
  readonly name: string;
  readonly tech: string;
  readonly desc: string;
}

export interface TelemetryLogEntry {
  readonly time: string;
  readonly stage: string;
  readonly msg: string;
  readonly status: 'ok' | 'info' | 'warn';
}
