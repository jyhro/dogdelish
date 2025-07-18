import Express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import adminRoute from "./routes/admin";
import userRoute from './routes/users.route'
import productRoute from './routes/products';
import { loginRouter, registerRouter } from "./routes/user";

const app = Express();

const corsOptions = {
	origin: "*",
	methods: ["GET", "POST", "PUT", "DELETE"],
	allowedHeaders: ["Content-Type", "Authorization"],
	credentials: true,
};

app.use(helmet());
app.use(Express.json());
app.use(cors(corsOptions));
app.use(Express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.get("/", (_, res) => {
	res.send("Welcome to DogDelish API!");
});

app.get("/healthcheck", (_, res) => {
	res.status(200).send({
		status: "ok",
		timestamp: new Date().toISOString(),
	});
});

app.use("/users", userRoute);
app.use("/admin", adminRoute);
app.use("/api/products", productRoute);
app.use('/api', loginRouter)
app.use('/api', registerRouter)

app.listen(3000, () => {
	console.log("Server is running on http://localhost:3000");
});

export default app;
