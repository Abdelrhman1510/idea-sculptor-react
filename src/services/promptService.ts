// API service for prompt improvement

const API_ENDPOINT = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface ImprovePromptResponse {
  success: boolean;
  improvedPrompt?: string;
  error?: string;
}

export async function improvePrompt(userIdea: string): Promise<string> {
  try {
    const response = await fetch(`${API_ENDPOINT}/api/improve-idea`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idea: userIdea }),
    });

    const data: ImprovePromptResponse = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to improve your idea. Please try again.');
    }

    if (!data.improvedPrompt) {
      throw new Error('No improved prompt received from server.');
    }

    return data.improvedPrompt;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to process your idea. Please check your connection and try again.');
  }
}
