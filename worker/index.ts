import axios from "axios"
import { resolve } from "bun"
import { WSS } from "./wss"
// map coins

const best_price: any = {}

async function FetchPRice() {
	const respsone = await axios.get(
		"https://api.dexscreener.com/latest/dex/tokens/G1DXVVmqJs8Ei79QbK41dpgk2WtXSGqLtx9of7o8BAGS,So11111111111111111111111111111111111111112"
	)
	return respsone.data
}

async function Worker(wss: WSS) {
	const latest_price = await FetchPRice()
	latest_price.pairs.forEach((ele: any) => {
		if (ele.dexId == "meteora" || ele.dexId == "raydium") {
			if (!best_price[ele.baseToken.symbol]) {
				console.log("SETTING PRICE OF ", ele.baseToken.symbol, "TO", ele.priceUsd)
				console.log(best_price)
				best_price[ele.baseToken.symbol] = ele.priceUsd
			}
			if (best_price[ele.baseToken.symbol] > ele.priceUsd) {
				console.log(`BEST PRICE OF ${ele.baseToken.symbol} IS ${ele.priceUsd}`)
				console.log(best_price)
				wss.sendUpdate(best_price)
				best_price[ele.baseToken.symbol] = ele.priceUsd
			}
		}
	})
}

async function main() {
	const wss = new WSS()
	setInterval(async () => {
		try {
			await Worker(wss)
		} catch (err) {
			console.error("Worker error:", err)
		}
	}, 2000)
}
main()
