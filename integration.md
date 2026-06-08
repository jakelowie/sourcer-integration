# Sourcer Component Library — CDN Integration

## 1. Add to `index.html`

```html
<head>
  <!-- Poppins font -->
  <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Poppins:300,400,500,600,700" />

  <!-- JT UI Theme v2 (Bootstrap utilities + base component styles) -->
  <link rel="stylesheet" href="https://qa-uithemeplatform.jobtarget.com/v2/css/main.bundle.min.css" />
  <script src="https://qa-uithemeplatform.jobtarget.com/v2/iife/main.bundle.min.js"></script>
  <script type="module">
    import { defineCustomElements } from 'https://qa-component-library-cdn.jobtarget.com/base-ui/v3/loader/index.js'
    defineCustomElements();
  </script>
</head>

<body>
  <!-- Sourcer UI web components -->
  <script type="module" src="https://qa-sourcer-components-cdn.jobtarget.com/sourcer/v0/dist/sourcer-ui/sourcer-ui.esm.js"></script>
</body>
```

## 2. Vite config (Vite apps only)

```ts
// vite.config.ts
import { resolve } from 'node:path'

const baseUiEsm = resolve('./node_modules/@jobtarget/base-ui/dist/esm')

export default defineConfig({
  resolve: {
    alias: { '/base-ui': baseUiEsm },
  },
  optimizeDeps: {
    exclude: ['@jobtarget/base-ui'],
  },
})
```

## 3. TypeScript declarations (React + TS apps only)

```ts
// src/custom-elements.d.ts
import type React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sourcer-profile-card": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        profile?: string;
        sourcerBaseUrl?: string;
        jobId?: string;
        utmMedium?: string;
        utmCampaign?: string;
      };
      "sourcer-profile-list": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        apiBaseUrl?: string;
        authToken?: string;
        jobId?: string;
        sourcerBaseUrl?: string;
        utmMedium?: string;
        utmCampaign?: string;
        resultLimit?: number;
      };
    }
  }
}
```

## 4. `sourcer-profile-card` usage

```tsx
<sourcer-profile-card
  profile={JSON.stringify(profileObject)}
  sourcerBaseUrl="https://qa-sourcing.jobtarget.com"
  jobId="12345"
  utmMedium="my-app"
/>
```

| Prop | Required | Description |
|---|---|---|
| `profile` | Yes | JSON-stringified profile object |
| `utmMedium` | Yes | Identifies the integrating app |
| `sourcerBaseUrl` | No | Deep-link base URL into Sourcer |
| `jobId` | No | Job context for the deep-link |
| `utmCampaign` | No | Identifies the specific campaign |

## 5. `sourcer-profile-list` usage

```tsx
<sourcer-profile-list
  apiBaseUrl="https://your-lambda-api.com"
  authToken={jwtToken}
  jobId="12345"
  sourcerBaseUrl="https://qa-sourcing.jobtarget.com"
  utmMedium="my-app"
  resultLimit={10}
/>
```

| Prop | Required | Description |
|---|---|---|
| `apiBaseUrl` | Yes | Sourcer Lambda API base URL |
| `authToken` | Yes | JWT bearer token |
| `jobId` | Yes | Job ID — triggers auto-load on mount |
| `utmMedium` | Yes | Identifies the integrating app |
| `sourcerBaseUrl` | No | Deep-link base URL into Sourcer |
| `resultLimit` | No | Profiles per page, 1–50 (default: 10) |
| `utmCampaign` | No | Identifies the specific campaign |
