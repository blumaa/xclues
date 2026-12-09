import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArchivePrompt } from "./ArchivePrompt";
import { Footer } from "../organisms/Footer";
import { ResultsPanel } from "../organisms/ResultsPanel";
import { withNavProviders } from "../../__mocks__/storyDecorators";
import type { GuessColor } from "../../types/stats";

/**
 * Tells daily players they can play past puzzles.
 * Card = results screen after a daily game. Pill = footer Archive link.
 */
const meta: Meta<typeof ArchivePrompt> = {
  title: "Game/ArchivePrompt",
  component: ArchivePrompt,
  parameters: { layout: "centered" },
  decorators: [
    withNavProviders,
    (Story) => <div style={{ width: 375, padding: 16 }}>{Story()}</div>,
  ],
};

export default meta;
type Story = StoryObj<typeof ArchivePrompt>;

const noop = () => {};

const winHistory: GuessColor[][] = [
  ["yellow", "yellow", "yellow", "yellow"],
  ["green", "green", "blue", "green"],
  ["green", "green", "green", "green"],
  ["blue", "blue", "blue", "blue"],
  ["purple", "purple", "purple", "purple"],
];

const lossHistory: GuessColor[][] = [
  ["yellow", "yellow", "yellow", "yellow"],
  ["green", "blue", "blue", "green"],
  ["purple", "blue", "blue", "blue"],
  ["green", "green", "purple", "green"],
  ["blue", "purple", "purple", "purple"],
];

/** Results screen after a daily win. */
export const ResultsWin: Story = {
  render: () => (
    <ResultsPanel
      gameStatus="won"
      mistakes={1}
      genre="films"
      guessHistory={winHistory}
      puzzleDate="2026-12-09"
      onViewPuzzle={noop}
    />
  ),
};

/** Results screen after a daily loss. Archive plays never touch the streak. */
export const ResultsLoss: Story = {
  render: () => (
    <ResultsPanel
      gameStatus="lost"
      mistakes={4}
      genre="films"
      guessHistory={lossHistory}
      puzzleDate="2026-12-09"
      onViewPuzzle={noop}
    />
  ),
};

/** Footer: Archive link as a pill with a New badge. */
export const FooterPill: Story = {
  render: () => <Footer />,
};
