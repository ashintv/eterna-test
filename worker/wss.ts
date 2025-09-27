import { WebSocketServer, WebSocket } from "ws";

export class WSS {
    private wss: WebSocketServer;

    constructor(port: number = 8080) {
        this.wss = new WebSocketServer({ port });

        this.wss.on("connection", (ws: WebSocket) => {
            console.log("Client connected");
            ws.on("message", (message: string) => {
                console.log("Received:", message.toString());
            });
            ws.send(JSON.stringify({ type: "welcome", message: "Hello from WSS server!" }));
        });

        console.log(`WebSocket server running on ws://localhost:${port}`);
    }

    sendUpdate(data: any) {
        const message = JSON.stringify(data);
        this.wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    }
}
