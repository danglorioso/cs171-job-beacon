# Job Beacon

CS 171 semester project.

## Public deployment

The prototype is live at **https://cs171.danglorioso.com**.

- **On a computer:** open the link in a desktop browser. The app is drawn as the Job Beacon device sitting on a desk.
- **On an iPhone:** open the link in Safari, then tap Share → Add to Home Screen to install it as an app. The app is landscape-only, so hold the phone sideways. Please note that the app is desgined for an iPhone 17 Pro.
- **Wizard-of-Oz control:** https://cs171.danglorioso.com/control is the facilitator page we used during our evaluation to drive the device. Actions include sending a job-match alert. Open it in a separate browser window from the device, not another tab in the same window: a device in a hidden tab stops checking for commands.

Setup step 2 links an actual LinkedIn account. You can sign in with your own LinkedIn account (the app doesn't read or store anything from it). Alternatively, you may click **skip**.

## Running it locally

You need Node.js installed (version 20 or newer).

```
git clone https://github.com/danglorioso/cs171-job-beacon.git
cd cs171-job-beacon
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

### What works locally

Everything works locally except **job alerts and the Wizard-of-Oz control**. They go through our team's Upstash Redis database, and its credentials are deliberately not in this repository. Without them, every button on http://localhost:3000/control stays grayed out. To try job alerts, use the [public deployment](#public-deployment).

LinkedIn sign-in also only works on the public deployment, so on a local copy tap **Skip** on setup step 2. We are really proud of this feature, though, so try it on the deployed version.

## Screenshots

### The device

In a desktop browser, the app is drawn as the physical Job Beacon on a desk, with the beacon on top.

<table>
<tr><td width="50%"><img src="docs/screenshots/scene-idle.png" alt="Waiting for a match: the beacon on top is off" width="420"><br>Waiting for a match: the beacon on top is off</td><td width="50%"><img src="docs/screenshots/scene-alert.png" alt="A job match: the beacon lights up and the screen shows the alert" width="420"><br>A job match: the beacon lights up and the screen shows the alert</td></tr>
</table>

### Setup

<table>
<tr><td width="50%"><img src="docs/screenshots/01-boot.png" alt="Boot-up" width="420"><br>Boot-up</td><td width="50%"><img src="docs/screenshots/02-welcome.png" alt="Welcome" width="420"><br>Welcome</td></tr>
<tr><td width="50%"><img src="docs/screenshots/03-setup-wifi.png" alt="Setup step 1: choose a Wi-Fi network" width="420"><br>Setup step 1: choose a Wi-Fi network</td><td width="50%"><img src="docs/screenshots/04-setup-wifi-connecting.png" alt="Connecting..." width="420"><br>Connecting...</td></tr>
<tr><td width="50%"><img src="docs/screenshots/05-setup-wifi-failed.png" alt="Connection Failed (Tufts_Wireless and Other always fail)" width="420"><br>Connection Failed (Tufts_Wireless and Other always fail)</td><td width="50%"><img src="docs/screenshots/06-setup-wifi-connected.png" alt="Connected! (Tufts_Secure)" width="420"><br>Connected! (Tufts_Secure)</td></tr>
<tr><td width="50%"><img src="docs/screenshots/07-setup-linkedin.png" alt="Setup step 2: scan the QR code to sign in with LinkedIn" width="420"><br>Setup step 2: scan the QR code to sign in with LinkedIn</td><td width="50%"><img src="docs/screenshots/08-setup-preferences.png" alt="Setup step 3: job preferences" width="420"><br>Setup step 3: job preferences</td></tr>
<tr><td width="50%"><img src="docs/screenshots/09-setup-preferences-location.png" alt="Location, with a suggestion" width="420"><br>Location, with a suggestion</td><td width="50%"><img src="docs/screenshots/10-setup-preferences-job-type.png" alt="Job Type" width="420"><br>Job Type</td></tr>
<tr><td width="50%"><img src="docs/screenshots/11-setup-preferences-salary.png" alt="Salary Range" width="420"><br>Salary Range</td><td width="50%"><img src="docs/screenshots/12-setup-preferences-benefits.png" alt="Benefits (optional)" width="420"><br>Benefits (optional)</td></tr>
<tr><td width="50%"><img src="docs/screenshots/13-setup-preferences-complete.png" alt="All required preferences set" width="420"><br>All required preferences set</td></tr>
</table>

### Daily use

<table>
<tr><td width="50%"><img src="docs/screenshots/14-home.png" alt="Home" width="420"><br>Home</td><td width="50%"><img src="docs/screenshots/15-home-sleeping.png" alt="Home, asleep after 60 s without a tap (or tap the time)" width="420"><br>Home, asleep after 60 s without a tap (or tap the time)</td></tr>
<tr><td width="50%"><img src="docs/screenshots/16-job-alert.png" alt="Job match alert" width="420"><br>Job match alert</td><td width="50%"><img src="docs/screenshots/17-job.png" alt="Job details" width="420"><br>Job details</td></tr>
<tr><td width="50%"><img src="docs/screenshots/18-job-applied.png" alt="After Apply" width="420"><br>After Apply</td><td width="50%"><img src="docs/screenshots/19-notifications.png" alt="Notifications" width="420"><br>Notifications</td></tr>
<tr><td width="50%"><img src="docs/screenshots/20-practice.png" alt="Interview practice: choose a question set" width="420"><br>Interview practice: choose a question set</td><td width="50%"><img src="docs/screenshots/21-practice-question.png" alt="Practice question" width="420"><br>Practice question</td></tr>
<tr><td width="50%"><img src="docs/screenshots/22-practice-complete.png" alt="Practice set complete" width="420"><br>Practice set complete</td></tr>
</table>

### Settings

<table>
<tr><td width="50%"><img src="docs/screenshots/23-settings.png" alt="Settings" width="420"><br>Settings</td><td width="50%"><img src="docs/screenshots/24-settings-job-preferences.png" alt="Job preferences" width="420"><br>Job preferences</td></tr>
<tr><td width="50%"><img src="docs/screenshots/31-settings-alarm.png" alt="Alarm settings" width="420"><br>Alarm settings</td><td width="50%"><img src="docs/screenshots/32-settings-wifi.png" alt="Wi-Fi settings" width="420"><br>Wi-Fi settings</td></tr>
</table>

<details open>
<summary>More settings screens</summary>

<table>
<tr><td width="50%"><img src="docs/screenshots/25-settings-location.png" alt="Job preferences: Location" width="420"><br>Job preferences: Location</td><td width="50%"><img src="docs/screenshots/26-settings-job-type.png" alt="Job preferences: Job Type" width="420"><br>Job preferences: Job Type</td></tr>
<tr><td width="50%"><img src="docs/screenshots/27-settings-salary-range.png" alt="Job preferences: Salary Range" width="420"><br>Job preferences: Salary Range</td><td width="50%"><img src="docs/screenshots/28-settings-location-range.png" alt="Job preferences: Location Range" width="420"><br>Job preferences: Location Range</td></tr>
<tr><td width="50%"><img src="docs/screenshots/29-settings-company-size.png" alt="Job preferences: Company Size" width="420"><br>Job preferences: Company Size</td><td width="50%"><img src="docs/screenshots/30-settings-benefits.png" alt="Job preferences: Benefits" width="420"><br>Job preferences: Benefits</td></tr>
<tr><td width="50%"><img src="docs/screenshots/33-settings-wifi-password.png" alt="Wi-Fi: password" width="420"><br>Wi-Fi: password</td><td width="50%"><img src="docs/screenshots/34-settings-wifi-redirect.png" alt="Wi-Fi: WLAN login redirect" width="420"><br>Wi-Fi: WLAN login redirect</td></tr>
<tr><td width="50%"><img src="docs/screenshots/35-settings-wifi-login.png" alt="Wi-Fi: username and password" width="420"><br>Wi-Fi: username and password</td><td width="50%"><img src="docs/screenshots/36-settings-wifi-connecting.png" alt="Wi-Fi: Connecting..." width="420"><br>Wi-Fi: Connecting...</td></tr>
<tr><td width="50%"><img src="docs/screenshots/37-settings-wifi-failed.png" alt="Wi-Fi: Connection Failed" width="420"><br>Wi-Fi: Connection Failed</td><td width="50%"><img src="docs/screenshots/38-settings-wifi-connected.png" alt="Wi-Fi: Connected!" width="420"><br>Wi-Fi: Connected!</td></tr>
<tr><td width="50%"><img src="docs/screenshots/39-settings-wifi-not-connected.png" alt="Wi-Fi: not connected" width="420"><br>Wi-Fi: not connected</td></tr>
</table>

</details>

### Wizard-of-Oz control

The facilitator's page at `/control`. It shows the connected device (its current screen, whether the beacon is lit, and the last alert's job, with whether that job fits the test scenario), the commands, and recent commands with whether the device received them. A button is grayed out when the device can't act on it, for example **LinkedIn paired** while the device isn't on setup step 2.

<img src="docs/screenshots/control.png" alt="Wizard-of-Oz control page" width="420">
