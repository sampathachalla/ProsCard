export type OpenAiClientOptions = {
  apiKey: string;
  timeoutMs: number;
  baseUrl?: string;
  fetchImpl?: typeof fetch;
};

export function createChatCompletionClient(options: OpenAiClientOptions) {
  const baseUrl = options.baseUrl ?? 'https://api.openai.com/v1';
  const fetchImpl = options.fetchImpl ?? fetch;
  return function postChatCompletion(this: unknown, body: () => object): Promise<Response> {
    return fetchImpl.call(this, `${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${options.apiKey}` },
      signal: AbortSignal.timeout(options.timeoutMs),
      body: JSON.stringify(body()),
    });
  };
}
