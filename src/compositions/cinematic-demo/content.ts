export const CONTENT = {
  coldOpen: "What if your code could think?",
  title: "THE FUTURE OF\nDEVELOPMENT",
  subtitle: "AI-Powered Engineering",
  problem: {
    header: "The Problem",
    text: "Developers spend 70% of their time reading code, debugging, and maintaining legacy systems. The creative work gets buried under repetition.",
  },
  solutionDiagram: `
direction: right

Developer: {
  shape: person
  style.fill: "#7c3aed"
  style.font-color: "#ffffff"
}

AI Agent: {
  shape: hexagon
  style.fill: "#06b6d4"
  style.font-color: "#ffffff"
}

Codebase: {
  shape: cylinder
  style.fill: "#1e293b"
  style.font-color: "#ffffff"
}

Tests: {
  shape: diamond
  style.fill: "#10b981"
  style.font-color: "#ffffff"
}

Deploy: {
  shape: cloud
  style.fill: "#f59e0b"
  style.font-color: "#ffffff"
}

Developer -> AI Agent: "Natural language"
AI Agent -> Codebase: "Reads & writes"
AI Agent -> Tests: "Validates"
Tests -> Deploy: "Auto-deploy"
Deploy -> Developer: "Feedback loop"
`,
  codeExample: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

async function buildFeature(description: string) {
  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: \`Build this feature: \${description}

        Requirements:
        - Write clean, production-ready TypeScript
        - Include comprehensive error handling
        - Add unit tests for all edge cases
        - Follow existing codebase conventions\`,
      },
    ],
  });

  return response.content;
}

// One prompt. Full implementation.
const feature = await buildFeature(
  "Add real-time collaboration with WebSockets"
);`,
  finale: "Build the future.\nOne prompt at a time.",
};
