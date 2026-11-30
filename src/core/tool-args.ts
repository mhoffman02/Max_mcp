/**
 * Boundary validation for MCP tool-call arguments (untrusted client input).
 */
export function normalizeToolArgs(toolName: string, args: unknown): Record<string, unknown> {
  if (args === undefined || args === null) {
    return {};
  }
  if (typeof args !== 'object' || Array.isArray(args)) {
    throw new Error(`Invalid call to ${toolName}: arguments must be an object`);
  }
  return args as Record<string, unknown>;
}
