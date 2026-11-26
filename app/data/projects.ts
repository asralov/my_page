export interface Project {
  id: number;
  title: string;
  category: "web" | "algo" | "game";
  description: string;
  tags: string[];
  link: string;
  download?: { url: string; label: string };
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Hasty Judgement",
    category: "game",
    description:
      "A multiplayer Unity game where quick player decisions change each round. Implemented networked gameplay in C#.",
    tags: ["Unity", "C#", "Multiplayer"],
    link: "https://asralov.itch.io/hasty-judgement",
  },
  {
    id: 2,
    title: "Algo Playground",
    category: "algo",
    description:
      "A browser app for exploring data structures and algorithms step by step.",
    tags: ["JavaScript", "HTML5/CSS3", "Algorithms"],
    link: "https://asralov.github.io/algo_playground/",
  },
  {
    id: 3,
    title: "GPU Sales & Value Tracker",
    category: "web",
    description:
      "Collects GPU listing prices with SerpAPI, then cleans and charts the results.",
    tags: ["Python", "NumPy", "Pandas", "SerpAPI"],
    link: "https://colab.research.google.com/drive/1RWs8o2DybkxKADhrAwubLUsLkBbf0zre?usp=sharing",
  },
  {
    id: 4,
    title: "Lose The Bias",
    category: "web",
    description:
      "A news site that gathers coverage from different outlets and creates short summaries, built with Node.js, Express, MongoDB, and an LLM API.",
    tags: ["Node.js", "Express", "LLM API", "MongoDB"],
    link: "https://github.com/asralov/csc337-final-project",
  },
  {
    id: 5,
    title: "Trie Data Structure Engine",
    category: "algo",
    description: "Java Trie implementation with prefix-search support.",
    tags: ["Java", "Data Structures", "OOP"],
    link: "https://github.com/asralov/CSC-345-Group-Project",
  },
  {
    id: 6,
    title: "Interactive Word Search Engine",
    category: "game",
    description:
      "Python word-search game with a Pygame interface, Trie-based word lookup, hints, and saved games.",
    tags: ["Python", "Pygame", "Trie", "DFS"],
    link: "https://github.com/asralov/wordSearchGame",
    download: {
      url: "https://github.com/asralov/my_page/releases/download/v1.0.0/Game.exe",
      label: "Download for Windows (.exe)",
    },
  },
  {
    id: 7,
    title: "From Bud To Bloom",
    category: "game",
    description:
      "A Unity simulation game with custom shaders and physics-based interactions.",
    tags: ["Unity", "C#", "Shaders"],
    link: "https://pulyau.itch.io/from-bud-to-bloom",
  },
  {
    id: 8,
    title: "Fishing Simulator 2D",
    category: "game",
    description:
      "A 2D fishing game with physics-based movement and collision handling.",
    tags: ["Unity", "C#", "2D Physics"],
    link: "https://pulyau.itch.io/fishing-simulator-2d",
  },
  {
    id: 9,
    title: "Before The Flush",
    category: "game",
    description:
      "A 3D runner where obstacles and player speed increase over time.",
    tags: ["Unity", "3D Graphics", "C#"],
    link: "https://asralov.itch.io/before-the-flush",
  },
  {
    id: 10,
    title: "The Last Hero",
    category: "game",
    description:
      "A 2D boss fight set to synthwave music. The boss uses a state machine.",
    tags: ["Unity", "State Machine AI", "C#"],
    link: "https://pulyau.itch.io/the-last-hero",
  },
  {
    id: 11,
    title: "Checkers Engine & Graphical UI",
    category: "web",
    description:
      "A Java Swing checkers game with move validation and a minimax opponent.",
    tags: ["Java", "Swing/GUI", "Minimax AI"],
    link: "https://github.com/asralov/CS335-Final-Project",
  },
];
