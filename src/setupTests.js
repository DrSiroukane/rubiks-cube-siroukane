// jest-dom adds custom matchers for asserting on DOM nodes.
import "@testing-library/jest-dom/vitest";
import { loadWords } from "./lessons/words.js";

await loadWords("en");
