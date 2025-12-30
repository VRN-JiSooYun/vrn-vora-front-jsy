import { apiLogger } from "../logger";

export function method(
  methods: Partial<
    Record<
      "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
      (req: Request) => Promise<Response> | Response
    >
  >,
) {
  return async (req: Request): Promise<Response> => {
    const handler = methods[req.method as keyof typeof methods];

    return handler != null
      ? await withLogger(handler)(req)
      : new Response("Method Not Allowed", { status: 405 });
  };
}

function withLogger(handler: (req: Request) => Promise<Response> | Response) {
  return async (req: Request): Promise<Response> => {
    const start = performance.now();
    try {
      const response = await handler(req);
      const duration = performance.now() - start;
      apiLogger.info(
        `${req.method} ${new URL(req.url).pathname} - ${response.status} - ${duration.toFixed(2)}ms`,
      );
      return response;
    } catch (error) {
      const duration = performance.now() - start;
      apiLogger.error(
        `${req.method} ${new URL(req.url).pathname} - 500 - ${duration.toFixed(2)}ms`,
      );
      throw error;
    }
  };
}
