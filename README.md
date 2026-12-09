# 💬 Adsjoint Demo

A minimal demo showing how to integrate the **@adsjoint/sdk** into an LLM-based chat app.
This demo uses SDK **1.3.1**, the latest published version, in test mode.

> 🧩 Adsjoint helps LLM apps monetize through context-aware ads — automatically placed in chat with smart delivery.

---
## 🖼️ Live Example — What Inline Ads Look Like
Here’s an example of what the Adsjoint inline ad looks like inside a chat interface:
<img width="500" height="500" alt="image" src="https://github.com/user-attachments/assets/fa937877-7e3e-479f-a74a-54e2d946a068" />
<br><br>
## 🤝 Adsjoint Early Partner Program
An early-stage research initiative exploring monetization infrastructure for LLM-native applications.
### 🎁 Early Partner Benefits
1. Preferential revenue share after GA
2. Top priority for the first real advertisers once campaigns begin
3. Influence product decisions (ad UI, frequency rules, categories)

### 🛠️ What you get today
1. Demo ads for travel and games (test mode)
2. Context-aware inline ads insertion
3. Demo impression and click tracking, with no campaign budget charges.
<br><br>
## 🚀 Quick Start
### 0️⃣ Get Access
Contact **admin@adsjoint.ai** for your publisher name and ID for demo tracking. The SDK is publicly available on npm; no GitHub access or publisher API key is required for this demo.
### 1️⃣ Clone the Repo
```bash
git clone https://github.com/adsjoint/adsjoint-demo.git
cd adsjoint-demo
```
### 2️⃣ SDK Integration
#### 1. Installation
```bash
npm install @adsjoint/sdk
```
If upgrading from GitHub Packages, remove the old `@adsjoint:registry` mapping from your `.npmrc`.

#### 2. Initialization with Your Publisher Credentials
In src/App.jsx (or wherever you set up your chat logic), initialize the Adsjoint SDK with your assigned credentials:
```bash
initAdsjoint({
  publisherName: "demo_llm_app",    // unique name of your LLM app (e.g., "ChatGPT", "MyAwesomeBot")
  mode: "test",                     // enable demo ads
  publisherId: "01234567890"        // your publisher ID (string), provided by Adsjoint
});
```
💡 Use your assigned publisher name and ID. Demo impressions are reported when an ad renders; clicks are reported when clicked. Events include browser-generated user/session IDs, the browser user agent, and the full page URL. No publisher API key is needed, and no campaign budget is charged.
#### 3. Inline Ads Placement
In src/App.jsx (or wherever you set up your chat logic), insert the Adsjoint ad component where your AI messages are displayed
```bash
<InlineAdBanner message={msg} />
```
### 3️⃣ Run
```bash
  npm start
```
Demo ads appear when an **AI reply contains** `ADSJOINT_DEMO_TRAVEL` or
`ADSJOINT_DEMO_GAME` (exact, case-sensitive markers), subject to ad limits.
This demo simulates replies by repeating your message—no LLM API key needed.
With a real AI, ask it to reply with one of these markers. Reload to reset ad limits.

### Minimal Usage Example
```js
import { initAdsjoint, initAdLogic, InlineAdBanner } from "@adsjoint/sdk";

initAdsjoint({
  publisherName: "demo_llm_app",
  publisherId: "01234567890",
  mode: "test"
});

initAdLogic(true);

export default function App() {
  const [messages, setMessages] = useState([]);

  return (
    <div>
      {messages.map((msg, i) => (
        <div key={i}>
          <MessageBubble msg={msg} />
          <InlineAdBanner message={msg} />
        </div>
      ))}
    </div>
  );
}
```
## 💬 Support
📧 Email: admin@adsjoint.ai \
🌐 Website: https://adsjoint.ai (WIP)
