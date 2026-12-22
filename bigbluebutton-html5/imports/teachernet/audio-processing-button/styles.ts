import styled from 'styled-components';
import { colorWhite } from '/imports/ui/stylesheets/styled-components/palette';
import { borderRadius } from '/imports/ui/stylesheets/styled-components/general';
import { btnFontWeight } from '/imports/ui/stylesheets/styled-components/typography';
import { smallOnly } from '/imports/ui/stylesheets/styled-components/breakpoints';

// Purple while high-fidelity sound is on, green while it's off
const HIGH_FIDELITY_ON_BG = '#6a3d9a';
const HIGH_FIDELITY_OFF_BG = '#3f8e3a';

// Two buttons in one pill: the toggle, then "…" for Settings > Audio
const Pill = styled.div<{ $highFidelity: boolean }>`
  display: inline-flex;
  align-items: stretch;
  flex-shrink: 0;
  height: 2rem;
  border-radius: ${borderRadius};
  overflow: hidden;
  color: ${colorWhite};
  background-color: ${({ $highFidelity }) => ($highFidelity
    ? HIGH_FIDELITY_ON_BG
    : HIGH_FIDELITY_OFF_BG)};

  // Too wide for a small screen's actions bar
  @media ${smallOnly} {
    display: none;
  }
`;

const PillButton = styled.button`
  display: flex;
  align-items: center;
  margin: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
  }

  &:focus-visible {
    outline: 2px solid ${colorWhite};
    outline-offset: -2px;
  }
`;

const ToggleButton = styled(PillButton)`
  padding: 0 0.85rem;
  font-size: 0.75rem;
  font-weight: ${btnFontWeight};
  letter-spacing: 0.02em;
  text-transform: uppercase;
  white-space: nowrap;
`;

const MoreButton = styled(PillButton)`
  padding: 0 0.6rem;
  border-left: 1px solid rgba(255, 255, 255, 0.3);

  [dir="rtl"] & {
    border-left: 0;
    border-right: 1px solid rgba(255, 255, 255, 0.3);
  }

  svg {
    width: 1rem;
    height: 1rem;
  }
`;

export default {
  Pill,
  ToggleButton,
  MoreButton,
};
