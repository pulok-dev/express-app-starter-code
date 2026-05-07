/* eslint-disable no-console */
import { Server } from "http";
import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

let server: Server;

const startServer = async () => {
  try {
    server = app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
    handleProcessEvents();
  } catch (error) {
    console.error("❌ Error during server startup:", error);
    process.exit(1);
  }
};

startServer();

const gracefulShutdown = (signal: string) => {
  if (server) {
    server.close(() => {
      console.log(`✅ Server closed gracefully after receiving ${signal}.`);
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

function handleProcessEvents() {
  process.on("SIGTERM", () => {
    console.error("❌ SIGTERM signal Received: Server is shutting down...");
    gracefulShutdown("SIGTERM");
  });
  process.on("SIGINT", () => {
    console.error("❌ SIGINT signal Received: Server is shutting down...");
    gracefulShutdown("SIGINT");
  });

  process.on("uncaughtException", (error) => {
    console.error(
      "❌ Uncaught Exception Detected: Server is shutting down...",
      error,
    );
    gracefulShutdown("uncaughtException");
  });

  process.on("unhandledRejection", (error) => {
    console.error(
      "❌ Unhandled Promise Rejection Detected: Server is shutting down...",
      error,
    );
    gracefulShutdown("unhandledRejection");
  });
};


// Promise.reject(new Error("Test unhandled rejection"));


// throw new Error("Test uncaught exception");



/**
 * unhandledRejection: This event is emitted when a Promise is rejected
 * and no error handler is attached to the promise within a turn of the
 * event loop. In this case, the code logs the error and
 * gracefully shuts down the server before exiting the process with
 * a non-zero exit code.
 *
 */

/**
 * uncaughtException: This event is emitted when an uncaught JavaScript
 * exception bubbles all the way back to the event loop. Similar to
 * unhandledRejection, the code logs the error, gracefully shuts down
 * the server, and exits the process with a non-zero exit code.
 */

/**
 * signals: The process.on("SIGINT") and process.on("SIGTERM") handlers
 * are set up to listen for termination signals. When the application receives
 * a SIGINT (e.g., when you press Ctrl+C) or SIGTERM signal,
 * it logs a message, gracefully shuts down the server, and then exits
 * the process with a zero exit code.
 */
