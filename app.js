import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import pageRouter from "./src/routes/pageRoutes.js";
import { siteMetadata } from "./src/config/seo.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// www.gangnamdaltokki.com 등 비정규 호스트는 정규 도메인으로 301 통합 (중복 색인 방지)
const canonicalHost = new URL(siteMetadata.baseUrl).host;
app.use((req, res, next) => {
  if (req.hostname === `www.${canonicalHost}`) {
    res.redirect(301, `${siteMetadata.baseUrl}${req.originalUrl}`);
    return;
  }
  next();
});

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", pageRouter);

app.use(
  express.static(path.join(__dirname, "public"), {
    maxAge: "7d",
    etag: true,
    setHeaders: (res, filePath) => {
      const fileName = path.basename(filePath);

      if (["robots.txt", "sitemap.xml", "rss.xml", "llms.txt", "site.webmanifest"].includes(fileName)) {
        res.setHeader("Cache-Control", "public, max-age=3600");
        return;
      }

      res.setHeader("Cache-Control", "public, max-age=604800, immutable");
    },
  })
);

app.use((req, res) => {
  res.status(404).json({ ok: false, message: "Not Found" });
});

// Centralized error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const payload = {
    ok: false,
    message: err.message || "Internal Server Error",
    code: err.code,
  };

  if (process.env.NODE_ENV !== "production") {
    payload.stack = err.stack;
  }

  res.status(status).json(payload);
});

const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => console.log(`Server listening on :${PORT}`));
