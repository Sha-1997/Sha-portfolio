import "dotenv/config";
import app from "./src/app.js";
import { seedPortfolioIfEmpty } from "./src/seed/seedPortfolio.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);

  // One-time seed from resume; runs only for empty tables and never
  // overwrites admin-panel edits. Non-blocking so health checks pass
  // immediately; failures are logged inside the seed function.
  seedPortfolioIfEmpty().catch((error) => {
    console.error("Portfolio seed: unexpected error:", error.message);
  });
});
