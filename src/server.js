import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import exphbs from "express-handlebars";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import siteRouter from "./routes/site.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({
  contentSecurityPolicy: false
}));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "..", "public")));
app.use('/styles', express.static(path.join(__dirname, "..", "public", "styles")));
app.use('/scripts', express.static(path.join(__dirname, "..", "public", "scripts")));
app.use('/images', express.static(path.join(__dirname, "..", "public", "images")));

const hbs = exphbs.create({
  layoutsDir: path.join(__dirname, "..", "views", "layouts"),
  partialsDir: path.join(__dirname, "..", "views", "partials"),
  defaultLayout: "main",
  extname: ".hbs",
  helpers: {
    eq(a, b) {
      return a === b;
    },
    formatNumber(value) {
      if (typeof value !== "number") {
        return value;
      }
      return value.toLocaleString("ru-RU");
    }
  }
});

app.engine(".hbs", hbs.engine);
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "..", "views"));

app.use("/", siteRouter);

app.use((req, res) => {
  res.status(404).render("pages/404", {
    title: "Страница не найдена — ДеревьЯ"
  });
});

app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(500).render("pages/500", {
    title: "Ошибка сервера — ДеревьЯ"
  });
});

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

export default app;

