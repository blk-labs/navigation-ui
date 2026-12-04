import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import AnimatedPortfolioTwoNav from './AnimatedPortfolioTwoNav';

const meta: Meta<typeof AnimatedPortfolioTwoNav> = {
  title: 'Components/AnimatedPortfolioTwoNav',
  component: AnimatedPortfolioTwoNav,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="min-h-screen bg-[#14161f]">
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AnimatedPortfolioTwoNav>;

export const Default: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
};

export const OpenProjects: Story = {
  args: { defaultOpen: true, defaultHoveredId: 'projects' },
};

export const OpenServices: Story = {
  args: { defaultOpen: true, defaultHoveredId: 'services' },
};
