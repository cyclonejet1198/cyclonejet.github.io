# Chatbot integration guide

This guide covers embedding the deployed chatbot in React and plain HTML/JavaScript websites. The supported integration in this repository is an **iframe**: the chatbot runs as its own application, and the host site embeds the appropriate route. This keeps the chatbot's styles and runtime isolated from the host page.

The React and vanilla examples below use the same iframe integration. This repository does not currently contain a standalone widget entry point or an importable React widget component.

## 1. Prepare and deploy the chatbot

1. Deploy the agent application in `src-node/agents` to a public HTTPS origin, for example `https://chat.example.com`.
2. Set the frontend's build-time environment variables:

   ```text
   VITE_API_URL=https://api.example.com
   VITE_EFSG_API_KEY=replace-with-approved-efsg-client-key
   VITE_EPL_API_KEY=replace-with-approved-epl-client-key
   ```

   `VITE_API_URL` is the API origin without a trailing slash; the frontend appends `/api`. The `/efsg` and `/epl` routes select their respective organization and API key. Replace the sample values with the values for your deployment.

   **Important:** Vite embeds `VITE_*` values in browser-delivered code. The frontend sends the organization key in the `x-api-key` request header, so these values must be approved for client-side use and must not be private secrets. Do not commit environment files containing credentials.
3. Build and deploy the application:

   ```bash
   cd src-node/agents
   npm ci
   npm run build
   ```

   Publish the generated `dist` directory at the root of the chatbot origin. Keep the SPA fallback configuration so direct requests to `/efsg` and `/epl` serve the application entry point.
4. Confirm the chatbot loads directly at:
   - `https://chat.example.com/efsg`
   - `https://chat.example.com/epl`

The backend must allow browser API requests from the **chatbot origin** via CORS. The requests originate inside the iframe, not from the parent website.

## 2. Allow the host website to embed it

For cross-origin embedding, configure response headers on both sides as needed:

- On the chatbot response, do not send `X-Frame-Options: DENY` or `SAMEORIGIN`. If using Content Security Policy, set `frame-ancestors` to the exact host origins allowed to embed the chatbot, for example:

  ```text
  Content-Security-Policy: frame-ancestors 'self' https://www.example.com
  ```

- If the host website has a Content Security Policy, its `frame-src` directive must allow `https://chat.example.com`.
- Use HTTPS for both the host website and chatbot to avoid mixed-content blocking.

Use the hosting provider's response-header settings to configure these policies. `frame-ancestors` must be sent as an HTTP response header; a meta tag is not sufficient. Avoid allowing arbitrary origins.

## 3. Embed from a React website

Set the chatbot origin to the deployed origin and choose the route for the organization:

```tsx
const CHATBOT_ORIGIN = "https://chat.example.com";
const organization = "efsg"; // "efsg" or "epl"
const organizationName =
  organization === "epl" ? "Enterprise Properties" : "Enterprise Funeral Services";
const chatbotUrl = new URL(`/${organization}`, CHATBOT_ORIGIN).toString();

export function ChatbotFrame() {
  return (
    <iframe
      className="chatbot-frame"
      src={chatbotUrl}
      title={`${organizationName} chatbot`}
    />
  );
}
```

Add the frame styles to the host application:

```css
.chatbot-frame {
  position: fixed;
  z-index: 9999;
  right: 0;
  bottom: 0;
  width: min(420px, 100vw);
  height: min(610px, 100dvh);
  border: 0;
  background: transparent;
}
```

Render the iframe near the document root (not inside an ancestor with `overflow: hidden` or a transformed stacking context) so its fixed positioning is not clipped.

## 4. Embed from a vanilla HTML and JavaScript website

Add a mount point and the same frame CSS to the host page:

```html
<div id="chatbot-mount"></div>

<style>
  .chatbot-frame {
    position: fixed;
    z-index: 9999;
    right: 0;
    bottom: 0;
    width: min(420px, 100vw);
    height: min(610px, 100dvh);
    border: 0;
    background: transparent;
  }
</style>

<script>
  const chatbotOrigin = "https://chat.example.com";
  const organization = "efsg"; // "efsg" or "epl"
  const mount = document.getElementById("chatbot-mount");

  if (!mount) {
    throw new Error("Chatbot mount element was not found.");
  }

  const iframe = document.createElement("iframe");
  iframe.className = "chatbot-frame";
  iframe.src = new URL(`/${organization}`, chatbotOrigin).toString();
  iframe.title =
    organization === "epl"
      ? "Enterprise Properties chatbot"
      : "Enterprise Funeral Services chatbot";

  mount.replaceChildren(iframe);
</script>
```

Place the script after the mount element, as shown, or load it with `defer`. Only set `organization` to `efsg` or `epl`; do not build the iframe URL from untrusted input.

## 5. Transparency and layout

The chatbot app detects when it is running in an iframe and makes its `html`, `body`, and `#root` backgrounds transparent. The host iframe is also explicitly transparent in the examples above. The chat conversation panel keeps its own light background for readability.

Do not set a white background on the iframe or on an opaque wrapper in the host page. Do not add a background to the embedded app's document root. To preview the result locally, run:

```bash
cd src-node/agents
npm run dev
```

Open the local Vite origin with `/transparency-demo.html` appended (for example, `http://localhost:5173/transparency-demo.html`), then open the chat using its button. The patterned host page should show through the empty area above the chat panel. The page is also available as `public/transparency-demo.html`.

## 6. Verify before release

- Test both `/efsg` and `/epl` from the real host website.
- Test desktop and mobile viewport sizes, including the open and closed chat states.
- Confirm the host page is visible through the empty area above the chat panel while the panel itself remains readable.
- Check the browser console and Network panel for blocked iframe, CSP, CORS, or API-key errors.
- Test the deployed build, not only the Vite development server; verify direct navigation and refresh on `/efsg` and `/epl`.
- If authentication is required, verify its redirect URI is registered for the chatbot origin and test sign-in in browsers that restrict third-party cookies.

### Troubleshooting

| Symptom | Check |
| --- | --- |
| White area above the chat | Confirm the deployed chatbot build includes the transparent embedded-document styles; check for opaque backgrounds on the host iframe or wrapper. |
| Browser refuses to display the iframe | Check the chatbot's `X-Frame-Options` and `Content-Security-Policy: frame-ancestors`, and the host's `frame-src`. |
| Chat appears but API data fails | Confirm the build-time `VITE_API_URL` and organization key, backend CORS for the chatbot origin, and API responses in Network tools. |
| Chat is cut off or positioned unexpectedly | Check iframe dimensions and ensure host ancestors do not clip or constrain the iframe. |
| Direct `/efsg` or `/epl` navigation returns 404 | Configure the chatbot host's SPA fallback to serve `index.html` for those routes. |
