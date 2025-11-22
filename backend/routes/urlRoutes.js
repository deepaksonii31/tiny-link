const express = require("express");
const router = express.Router();

const {
  createShortLink,
  listLinks,
  getStats,
  removeLink,
  redirectLink,
} = require("../controllers/urlController");

// API endpoints (must come BEFORE redirect)
router.post("/api/links", createShortLink);
router.get("/api/links", listLinks);
router.get("/api/links/:code", getStats);
router.delete("/api/links/:code", removeLink);

// Redirect endpoint (must ALWAYS be last)
router.get("/:code", redirectLink);

module.exports = router;
