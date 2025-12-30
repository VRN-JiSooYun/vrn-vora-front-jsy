export const websocket: Bun.WebSocketHandler<undefined> = {
  message(ws, message) {
    if (typeof message === "string") {
      ws.sendText(`ECHO: ${message}`);
    }
  },
  open(ws) {
    ws.sendText("Hello from ECHO server!");
  },
  close(ws, code, reason) {
    console.log(`ws is closed. Code: ${code}, Reason: ${reason}`);
  },
  drain(ws) {},
};
