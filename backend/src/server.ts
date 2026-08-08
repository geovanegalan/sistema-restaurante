import { buildApp } from "./app.ts";
import "dotenv/config";

const app = buildApp();
const PORT = 3333;

app
	.listen({
		port: PORT,
		host: "0.0.0.0",
	})
	.then(() => {
		console.log(`Servidor rodando na porta ${PORT}`);
	})
	.catch((err) => {
		app.log.error(err);
		process.exit(1);
	});
