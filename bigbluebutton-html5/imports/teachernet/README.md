# TeacherNet client changes

TeacherNet-only code for the meeting client lives in this folder, so it stays apart from upstream
files and upstream merges don't touch it. Import it with absolute paths
(`/imports/teachernet/...`).

Where an upstream file has to change (to render a component from here, or to change a default),
keep the edit to a line or two and mark it with a `TeacherNet:` comment.

## Contents

| Path | What it does |
| --- | --- |
| `audio-processing-button/` | Action bar "high-fidelity sound" pill that switches the microphone between Original Audio and Standard Filtering (the Settings > Audio choice); its "…" opens Settings > Audio. Hidden on phones and on small screens (`smallOnly`) |

## Edits to upstream files

| File | Change |
| --- | --- |
| `imports/ui/components/actions-bar/component.jsx` | Renders `TeacherNetAudioProcessingButton` before the audio controls |
| `imports/ui/components/layout/defaultValues.js` | Camera dock defaults to the left of the content (`CONTENT_LEFT`) |
| `imports/ui/components/settings/enums.js` | Settings has no About tab |
| `package.json` | `@bigbluebutton/tldraw` comes from the TeacherNet build (`padaliyajay/bbb-tldraw`, `tn-v1`) |
