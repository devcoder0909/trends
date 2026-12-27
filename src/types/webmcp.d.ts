import 'react';

export interface WebMcpToolAnnotationHints {
  readOnlyHint?: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  openWorldHint?: boolean;
}

export interface WebMcpToolDefinition<TInput = Record<string, unknown>, TResult = unknown> {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: WebMcpToolAnnotationHints;
  execute: (args: TInput, client?: unknown) => Promise<TResult> | TResult;
}

export interface WebMcpRegisterOptions {
  signal?: AbortSignal;
}

export interface WebMcpModelContext {
  registerTool: <TInput = Record<string, unknown>, TResult = unknown>(
    tool: WebMcpToolDefinition<TInput, TResult>,
    options?: WebMcpRegisterOptions,
  ) => void;
  unregisterTool?: (name: string) => void;
  provideContext?: (context: { tools?: WebMcpToolDefinition[] }) => void;
  clearContext?: () => void;
}

declare module 'react' {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: string;
  }

  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
    toolparamtitle?: string;
  }
}
