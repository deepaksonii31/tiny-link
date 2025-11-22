const nanoid = require("../utils/generateShortId");
const {
  createLink,
  findByCode,
  incrementClicks,
  deleteLink,
  getAllLinks,
} = require("../models/urlModel");

// Helper: Simple URL validation
function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// POST /api/links
exports.createShortLink = async (req, res) => {
  try {
    const { url, code } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    if (!isValidUrl(url)) {
      return res.status(400).json({ error: "Invalid URL" });
    }

    // Validate custom code pattern
    let finalCode = code || nanoid();

    if (!/^[A-Za-z0-9]{6,8}$/.test(finalCode)) {
      return res
        .status(400)
        .json({ error: "Code must be 6-8 alphanumeric characters" });
    }

    // Check if code already exists
    const exists = await findByCode(finalCode);
    if (exists) {
      return res.status(409).json({ error: "Code already exists" });
    }

    const newLink = await createLink(finalCode, url);

    return res.status(201).json(newLink);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Server error" });
  }
};

// GET /api/links
exports.listLinks = async (req, res) => {
  try {
    const links = await getAllLinks();
    return res.json(links);
  } catch (e) {
    return res.status(500).json({ error: "Server error" });
  }
};

// GET /api/links/:code
exports.getStats = async (req, res) => {
  try {
    const code = req.params.code;
    const link = await findByCode(code);

    if (!link) {
      return res.status(404).json({ error: "Code not found" });
    }

    return res.json(link);
  } catch (e) {
    return res.status(500).json({ error: "Server error" });
  }
};

// DELETE /api/links/:code
exports.removeLink = async (req, res) => {
  try {
    const code = req.params.code;
    const link = await findByCode(code);

    if (!link) {
      return res.status(404).json({ error: "Code not found" });
    }

    await deleteLink(code);
    return res.json({ message: "Deleted" });
  } catch (e) {
    return res.status(500).json({ error: "Server error" });
  }
};

// GET /:code → redirect
exports.redirectLink = async (req, res) => {
  try {
    const code = req.params.code;
    const link = await findByCode(code);

    if (!link) {
      return res.status(404).send("Not found");
    }

    await incrementClicks(code);

    return res.redirect(link.original_url);
  } catch (e) {
    return res.status(500).send("Server error");
  }
};
