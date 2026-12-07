import { Router } from "express";
import {
  redirectLegacyLandingPage,
  renderCommunityReviews,
  renderHealth,
  renderHomePage,
  renderLlmsTxt,
  renderRobots,
  renderRssFeed,
  renderSitemap,
} from "../controllers/pageController.js";

const router = Router();

router.get("/", renderHomePage);
router.get("/sitemap.xml", renderSitemap);
router.get("/rss.xml", renderRssFeed);
router.get("/robots.txt", renderRobots);
router.get("/llms.txt", renderLlmsTxt);
router.get("/healthz", renderHealth);
router.get("/api/community-reviews", renderCommunityReviews);
router.get("/:slug", redirectLegacyLandingPage);

export default router;
