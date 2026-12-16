export function releaseBlockers(
  approvals: Record<string, string>,
  env: Record<string, string | undefined>,
): string[];
export function readApprovals(): Record<string, string>;
