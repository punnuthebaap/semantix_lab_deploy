import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { loadEnvironment } from "./config/env.js";

loadEnvironment();

const port = process.env.PORT || 5000;

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error);
    process.exit(1);
  });
