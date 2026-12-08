import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";
import initializeModels from "./config/initializeModels.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    await initializeModels();

    app.listen(PORT, () => {
      console.log(`BookEase server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();