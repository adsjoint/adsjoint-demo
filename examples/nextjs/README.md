# Next.js test-mode integration

Install `@adsjoint/sdk` from public npm, then copy `AdsjointDemo.jsx` into your
Next.js application, for example `app/components/AdsjointDemo.jsx`.

Render it from `app/page.jsx`:

```jsx
import AdsjointDemo from "./components/AdsjointDemo";

export default function Page() {
  return <AdsjointDemo publisherName="YOUR_PUBLISHER_NAME" publisherId="YOUR_PUBLISHER_ID" />;
}
```

`AdsjointDemo.jsx` explicitly sets test mode inside its `useEffect`:

```js
initAdsjoint({ publisherName, publisherId, mode: "test" });
```

You do not need to pass a mode prop to `<AdsjointDemo>`. Use the name and ID
assigned by Adsjoint. No publisher API key is required.
The component initializes the SDK in an effect, then permits simulated completed
AI replies. For your real chat, render `InlineAdBanner` below completed AI replies
only after initialization. The marker must be in the AI response, not just a user prompt.

Demo impressions/clicks are recorded as demo events and never charge budgets.
They include browser-generated user/session IDs and user agent, but no page URL;
see the main README for tracking details.

Verified with a production build and Chrome on Next.js 16.5.1, React 19.2.0,
and SDK 1.3.3. This does not test every Next.js version or application architecture.
