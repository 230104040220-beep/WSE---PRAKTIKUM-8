const router = require("express").Router();
const { health } = require("../controllers/system.controller");

router.get("/health", health);

// PASTIKAN BARIS INI ADA:
module.exports = router;