/**
 * Simulates client-side method calling our ask Question API
 */
import { askQuestion } from "./ask-question.js";

const PROMPT_STRING = "\x1b[1;32mEnter prompt (Q to quit):\x1b[0m ";

// For testing the RAG pipeline in Terminal
async function main() {
  process.stdout.write("\x1b[1;34mStart chatting!\x1b[0m\n\n");
  process.stdout.write(PROMPT_STRING);

  let messageHistory = null;

  process.stdin.on("data", async (input) => {
    const prompt = input.toString().trim();

    // Exit when user enters Q
    if (prompt.toUpperCase() === "Q") {
      console.log("\nExiting...");
      process.exit(0);
    }

    if (!prompt) {
      process.stdout.write(PROMPT_STRING);
      return;
    }

    try {
      // Display tokens immediately as Ollama generates them
      let started = false;

      const response = await askQuestion(
        prompt,
        (token) => {
          if (!started) {
            process.stdout.write("\n\x1b[1;34mResponse:\x1b[0m ");
            started = true;
          }
          process.stdout.write(token);
        },
        messageHistory,
      );

      // store message history
      messageHistory = response.messageHistory;

      // Display only unique source URLs
      process.stdout.write("\n\n\x1b[1;34mSources used:\x1b[0m\n");

      const uniqueUrls = [
        ...new Set(
          (response.sources ?? []).map((src) => src.url).filter(Boolean),
        ),
      ];

      for (const url of uniqueUrls) {
        process.stdout.write(`\x1b[1;35m${url}\x1b[0m\n`);
      }

      process.stdout.write("\n");

      // Display time metrics
      for (let metric in response.times)
        process.stdout.write(
          `\x1b[1;34m${`${metric}:`.padEnd(20, " ")}\x1b[0m ${response.times[metric].toFixed(2)} seconds\n`,
        );
    } catch (error) {
      console.error("\nChatbot error:", error.message);
    }

    process.stdout.write(PROMPT_STRING);
  });
}

main().catch((error) => {
  console.error("Something went wrong:", error);
});
