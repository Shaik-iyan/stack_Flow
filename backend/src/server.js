import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 5000;
try {
  if (process.env.MONGODB_URI) await connectDB();
  else console.warn("MONGODB_URI is missing; starting API without database connection.");
  app.listen(PORT, () => console.log(`StockFlow API listening on port ${PORT}`));
} catch (error) {
  console.error("Failed to start server:", error.message);
  process.exit(1);
}
