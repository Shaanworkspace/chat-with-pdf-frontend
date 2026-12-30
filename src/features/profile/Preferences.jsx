import Switch from '../../components/Switch.jsx'
import { useProfile } from './useProfile.js'

export default function Preferences() {
  const { settings, updateSettings } = useProfile()

  return (
    <div className="-my-4 divide-y divide-line">
      <Switch
        label="Press Enter to ask"
        hint="When off, Enter adds a line and Ctrl or Cmd + Enter asks."
        isOn={settings.enterSends}
        onChange={(enterSends) => updateSettings({ enterSends })}
      />
      <Switch
        label="Open the PDF with the chat"
        hint="Shows the PDF beside the conversation right away, on wide screens."
        isOn={settings.opensPdf}
        onChange={(opensPdf) => updateSettings({ opensPdf })}
      />
      <Switch
        label="Larger text"
        hint="Makes questions and answers easier to read."
        isOn={settings.largeText}
        onChange={(largeText) => updateSettings({ largeText })}
      />
    </div>
  )
}
