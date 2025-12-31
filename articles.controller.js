const { ok } = require("../utils/response");

function listArticles(req, res) {
  // Saat ini hanya mengembalikan array kosong sebagai placeholder
  return ok(res, [], "Articles list (stub)");
}

module.exports = { listArticles };