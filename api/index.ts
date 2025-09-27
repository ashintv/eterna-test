import express, { type Request, type Response, type NextFunction } from "express"
import http from "http"
import { WebSocketServer, WebSocket } from "ws"
import cors from "cors"

const app = express()
const server = http.createServer(app)
app.use(cors())
app.use(express.json())

app.post("/order", (req: Request, res: Response) => {
	const orderId = Math.floor(Math.random() * 10000)
	res.json({ orderId })
})


app.get("/price", (req: Request, res: Response) => {
	res.json({ price: 100 })
})

const wss = new WebSocketServer({ noServer: true })


app.use((req: Request, res: Response, next: NextFunction) => {
	const upgradeHeader = req.headers.upgrade
	if (upgradeHeader && upgradeHeader.toLowerCase() === "websocket") {
		wss.handleUpgrade(req, req.socket as any, Buffer.alloc(0), (ws) => {
			wss.emit("connection", ws, req)
		})
	} else {
		next()
	}
})

// WebSocket connection logic
wss.on("connection", (ws: WebSocket) => {
	console.log("🔗 WebSocket connected")
	ws.send("Hello! WebSocket connection established 🎉")

	let counter = 0
	const interval = setInterval(() => {
		counter++
		ws.send(JSON.stringify({ progress: counter }))
		if (counter >= 5) {
			ws.send(JSON.stringify({ done: true }))
			clearInterval(interval)
			ws.close()
		}
	}, 1000)

	ws.on("close", () => {
		console.log("❌ WebSocket closed")
		clearInterval(interval)
	})
})

// Start server
server.listen(3001, () => {
	console.log("🚀 Server running on http://localhost:3000")
})
