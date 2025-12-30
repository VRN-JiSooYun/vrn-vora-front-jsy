export function fetch(
  this: Bun.Server<undefined>,
  req: Request,
  server: Bun.Server<undefined>,
): Response | undefined {
  const url = new URL(req.url);
  const pathname = url.pathname.endsWith("/")
    ? url.pathname.slice(0, -1)
    : url.pathname;

  switch (pathname) {
    case "/ws/echo":
      server.upgrade(req);
      return;

    default:
      return new Response("Not Found", { status: 404 });
  }
}
