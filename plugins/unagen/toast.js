'use strict';
/**
 * Desktop notification for Universe messages. Windows (PowerShell toast), macOS (osascript), Linux (notify-send).
 * Message text is passed as environment variables or arguments, never as code.
 * Set UNIVERSE_TOAST=0 to turn notifications off.
 */
const { spawn } = require('child_process');
const path = require('path');

// Windows: toasts appear as "Universe" with the Universe icon. The app id is registered for the current
// user (HKCU\Software\Classes\AppUserModelId), no install or admin rights needed. If that fails, or with
// UNIVERSE_TOAST_APPID=powershell, PowerShell's own registered app id is used instead.
const PS = [
  '[Windows.UI.Notifications.ToastNotificationManager,Windows.UI.Notifications,ContentType=WindowsRuntime] | Out-Null',
  '$app = "{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\\WindowsPowerShell\\v1.0\\powershell.exe"',
  'if ($env:UNIVERSE_TOAST_APPID -ne "powershell") {',
  '  try {',
  '    $k = "HKCU:\\Software\\Classes\\AppUserModelId\\Universe.Alerts"',
  '    if (-not (Test-Path $k)) { New-Item -Path $k -Force | Out-Null }',
  '    Set-ItemProperty -Path $k -Name DisplayName -Value "Unagen"',
  '    if ($env:UNIVERSE_TOAST_ICON -and (Test-Path -LiteralPath $env:UNIVERSE_TOAST_ICON)) { Set-ItemProperty -Path $k -Name IconUri -Value $env:UNIVERSE_TOAST_ICON }',
  '    $app = "Universe.Alerts"',
  '  } catch {}',
  '}',
  '$x = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)',
  '$t = $x.GetElementsByTagName("text")',
  '$t.Item(0).AppendChild($x.CreateTextNode($env:UNIVERSE_TOAST_TITLE)) | Out-Null',
  '$t.Item(1).AppendChild($x.CreateTextNode($env:UNIVERSE_TOAST_BODY)) | Out-Null',
  '[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($app).Show([Windows.UI.Notifications.ToastNotification]::new($x))',
  'Start-Sleep -Milliseconds 500',
].join('\n');

/** Shows a notification. Resolves when the helper exits (never rejects). Not detached: on Windows a detached PowerShell exits before the toast shows. */
function toast(title, body) {
  if (process.env.UNIVERSE_TOAST === '0') return Promise.resolve();
  title = String(title || 'Unagen').slice(0, 100);
  body = String(body || '').slice(0, 250);
  let cmd, args, env = process.env;
  if (process.platform === 'win32') {
    cmd = 'powershell.exe';
    args = ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(PS, 'utf16le').toString('base64')];
    env = Object.assign({}, process.env, { UNIVERSE_TOAST_TITLE: title, UNIVERSE_TOAST_BODY: body,
      UNIVERSE_TOAST_ICON: path.join(__dirname, '.claude-plugin', 'icon.png') });
  } else if (process.platform === 'darwin') {
    cmd = 'osascript';
    args = ['-e', 'on run argv', '-e', 'display notification (item 2 of argv) with title (item 1 of argv)', '-e', 'end run', title, body];
  } else {
    cmd = 'notify-send';
    args = ['--app-name=Unagen', '--icon=' + path.join(__dirname, '.claude-plugin', 'icon.png'), title, body];
  }
  return new Promise((resolve) => {
    let child;
    try { child = spawn(cmd, args, { stdio: 'ignore', windowsHide: true, env }); } catch (e) { return resolve(); }
    const timer = setTimeout(() => { try { child.kill(); } catch (e) {} resolve(); }, 5000);
    child.on('error', () => { clearTimeout(timer); resolve(); });
    child.on('exit', () => { clearTimeout(timer); resolve(); });
  });
}

/** Title and body for a batch of messages. */
function summary(messages) {
  const n = messages.length;
  const who = (m) => m.from + (m.direct_to_you ? ' (direct)' : (m.to ? ' -> ' + m.to : ''));
  const title = n === 1 ? 'Unagen: ' + who(messages[0]) : 'Unagen: ' + n + ' new messages';
  const body = messages.map((m) => (n === 1 ? '' : who(m) + ': ') + m.room_name + ' - ' + String(m.preview || m.body || '').replace(/\s+/g, ' ').slice(0, 120)).join('\n');
  return { title, body };
}

module.exports = { toast, summary };
