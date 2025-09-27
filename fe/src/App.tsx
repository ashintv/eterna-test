import { Card, CardContent } from "@/components/ui/card"
import { APITester } from "./APITester"
import "./index.css"

import logo from "./logo.svg"
import reactLogo from "./react.svg"
import { useEffect, useState } from "react"
import axios from "axios"

export function App() {
	const [price, setPrice] = useState("")
	useEffect(() => {
		// Use ws:// + correct port
		const socket = new WebSocket("ws://localhost:3001/order")

		socket.onopen = () => {
			console.log("WebSocket connected")
		}

		socket.onmessage = (event) => {
			// The server sends JSON strings
			try {
				const data = JSON.parse(event.data)
				console.log("Received:", data)
			} catch (err) {
				console.log("Received string:", event.data)
			}
		}

		socket.onerror = (err) => {
			console.error("WebSocket error:", err)
		}

		socket.onclose = () => {
			console.log("WebSocket closed")
		}

		// Cleanup on unmount
		return () => {
			socket.close()
		}
	}, [])/

	const [price2, setPrice2] = useState("")

	useEffect(() => {
		const fetchPrice = async () => {
			try {
				const respsonse = await axios.get("http://localhost:3001/price")
				setPrice2(respsonse.data.price)
			} catch (e) {
				setPrice2("Initila error")
			}
		}
		fetchPrice()
		const socket = new WebSocket("ws://localhost:8080")
		socket.onmessage = (event) => {
			// setPrice2(event.data)
		}
	}, [])
	return (
		<div>
			<div>
				Methode 1<div>{price ? price : "data here"}</div>
			</div>
			<br />
			<br />

			<div>
				Methode 2<div>{price2}</div>
			</div>
		</div>
	)
}

export default App
