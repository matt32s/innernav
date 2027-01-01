export const recognitionPaths = [
  {
    slug: "transmission-viii",
    question: "Someone gets under your skin. Again.",
    description:
      "Look at the patterns and wounds you keep meeting through other people.",
    reflection:
      "Think of one recent moment when someone got under your skin. What did you feel? What response did you feel pulled toward?",
    prompts: ["What is this bringing up in me?"],
    relatedSlug: "transmission-x",
    relatedReason: "Continue with the meaning we give to a difficult moment.",
  },
  {
    slug: "transmission-x",
    question: "One thing goes wrong. Suddenly, you’re the problem.",
    description:
      "Notice when a problem with a task becomes a judgment about who you are.",
    reflection:
      "Try writing two separate sentences. Give the event its own space, then notice the meaning you attach to it.",
    prompts: ["What happened?", "What am I making it mean about me?"],
    relatedSlug: "transmission-viii",
    relatedReason:
      "Continue with the reactions that come up around other people.",
  },
] as const;

export const recognitionFor = (slug: string) =>
  recognitionPaths.find((path) => path.slug === slug);
