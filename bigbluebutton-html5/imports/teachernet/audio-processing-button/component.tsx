/* eslint-disable no-underscore-dangle */
import React, { useCallback, useState } from 'react';
import { useReactiveVar } from '@apollo/client';
import { defineMessages, useIntl } from 'react-intl';
import TooltipContainer from '/imports/ui/components/common/tooltip/container';
import deviceInfo from '/imports/utils/deviceInfo';
import AudioManager from '/imports/ui/services/audio-manager';
import useIsAudioConnected from '/imports/ui/components/audio/audio-graphql/hooks/useIsAudioConnected';
import { getSettingsSingletonInstance } from '/imports/ui/services/settings';
import { SETTINGS } from '/imports/ui/services/settings/enums';
import useSettings from '/imports/ui/services/settings/hooks/useSettings';
import useUserChangedLocalSettings from '/imports/ui/services/settings/hooks/useUserChangedLocalSettings';
import SettingsContainer from '/imports/ui/components/settings/container';
import { SETTINGS_TABS } from '/imports/ui/components/settings/enums';
import { updateSettings } from '/imports/ui/components/settings/service';
import { getEffectiveAudioProcessingMode } from '/imports/api/audio/client/bridge/service';
import { AudioFilterMode } from '/imports/ui/components/settings/submenus/audio/types';
import Styled from './styles';

// TeacherNet: switches the microphone between Original Audio ("high-fidelity sound") and
// Standard Filtering, the same choice as Settings > Audio, from the actions bar. "…" opens
// Settings > Audio. The toggle text isn't in the locale files, so it shows the English
// defaultMessage in every language

const intlMessages = defineMessages({
  turnOffHighFidelity: {
    id: 'app.teachernet.audioProcessing.turnOffHighFidelity',
    description: 'button label while the microphone sends the original audio',
    defaultMessage: 'Turn off high-fidelity sound',
  },
  turnOnHighFidelity: {
    id: 'app.teachernet.audioProcessing.turnOnHighFidelity',
    description: 'button label while the microphone audio is filtered',
    defaultMessage: 'Turn on high-fidelity sound (headphones required)',
  },
  audioSettings: {
    id: 'app.submenu.audio.audioSectionTitle',
    description: 'label of the button that opens Settings > Audio',
  },
});

// "More" dots for the settings part of the pill
const MoreIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
);

const TeacherNetAudioProcessingButton: React.FC = () => {
  const intl = useIntl();
  const setLocalSettings = useUserChangedLocalSettings();
  // Re-renders on any change of the audio settings group, including one made in Settings
  useSettings(SETTINGS.AUDIO);
  const isAudioConnected = useIsAudioConnected();
  // @ts-ignore - JS reactive var
  const isListenOnly = useReactiveVar(AudioManager._isListenOnly.value) as boolean;
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Any filtered mode counts as high-fidelity off
  const isHighFidelity = getEffectiveAudioProcessingMode() === 'original';

  const handleToggle = useCallback(() => {
    const nextMode: AudioFilterMode = isHighFidelity ? 'standard' : 'original';

    // Same as AudioMenu.handleAudioFilterModeChange followed by Save: the mode is the only record
    // of the filter choice, and an explicit pick drops any pre-4.0 microphoneConstraints record.
    // The audio container picks the new mode up and re-applies the microphone constraints
    const Settings = getSettingsSingletonInstance();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { microphoneConstraints, ...application } = Settings.application;
    updateSettings(
      {
        application,
        audio: { ...Settings.audio, processingMode: nextMode },
      },
      null,
      setLocalSettings,
    );
  }, [isHighFidelity, setLocalSettings]);

  const APP_CONFIG = window.meetingClientSettings.public.app;
  // Hidden on phones (too wide for their actions bar; small screens hide it with CSS too), where
  // Settings hides the audio filters, and without a microphone (not in audio, or listen only)
  const showButton = !deviceInfo.isPhone
    && APP_CONFIG.showAudioFilters !== false
    && isAudioConnected
    && !isListenOnly;

  const toggleLabel = intl.formatMessage(isHighFidelity
    ? intlMessages.turnOffHighFidelity
    : intlMessages.turnOnHighFidelity);
  const settingsLabel = intl.formatMessage(intlMessages.audioSettings);

  const renderButton = () => (
    <Styled.Pill $highFidelity={isHighFidelity}>
      <Styled.ToggleButton
        type="button"
        onClick={handleToggle}
        data-test="teachernetAudioProcessingButton"
      >
        {toggleLabel}
      </Styled.ToggleButton>
      <TooltipContainer title={settingsLabel}>
        <Styled.MoreButton
          type="button"
          onClick={() => setIsSettingsOpen(true)}
          aria-label={settingsLabel}
          data-test="teachernetAudioSettingsButton"
        >
          {MoreIcon}
        </Styled.MoreButton>
      </TooltipContainer>
    </Styled.Pill>
  );

  return (
    <>
      {showButton && renderButton()}
      {isSettingsOpen && (
        <SettingsContainer
          isOpen={isSettingsOpen}
          setIsOpen={setIsSettingsOpen}
          selectedTab={SETTINGS_TABS.AUDIO}
        />
      )}
    </>
  );
};

export default TeacherNetAudioProcessingButton;
