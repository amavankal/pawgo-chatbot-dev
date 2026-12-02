// embedding model constants
export const OLLAMA_URL = "http://127.0.0.1:11434";
export const EMBEDDING_MODEL = "qwen3-embedding:4b";
export const VECTOR_SIZE = 2560;

// chat model constants
export const CHAT_MODEL = "qwen3.5:4b";

// rewriter model
export const REWRITER_MODEL = "qwen3.5:0.8b";

// export models to load
export const LOAD_MODELS = [EMBEDDING_MODEL, CHAT_MODEL, REWRITER_MODEL];

// vector db constants
export const QDRANT_URL = "http://127.0.0.1:6333";
export const COLLECTION = "pawgo_dogcare";

// Send an HTTP request to Ollama and return its JSON response.
export async function requestJSON(url, options = {}) {
  const response = await fetch(url, options);

  // Stop with the server's response included if Ollama reports an error.
  if (!response.ok) {
    const body = await response.text();
    throw new Error("Request failed (" + response.status + "): " + body);
  }

  return response.json();
}

export async function isOllamaServerRunning() {
  try {
    const response = await fetch(`${OLLAMA_URL}/api/version`);
    return response.ok;
  } catch {
    return false;
  }
}
