# OpenRouter Relay

Minimal Cloudflare Worker that transparently proxies requests to OpenRouter.

## Deploy

```sh
npm install -g wrangler
wrangler deploy
```

## Configuration

Set secrets/vars in Cloudflare (`.dev.vars` for local, `wrangler secret put` for prod):

| Name                 | Required | Description                                          |
| -------------------- | -------- | ---------------------------------------------------- |
| `OPENROUTER_API_KEY` | no       | Injected as the `Authorization` bearer token         |
| `UPSTREAM_BASE_URL`  | no       | Upstream origin, defaults to `https://openrouter.ai` |
| `RELAY_TOKEN`        | no       | Shared secret; requests must send `X-Relay-Token`    |

## Usage

Point your client at the worker URL instead of `https://openrouter.ai`. Path, query, method, headers, and body are forwarded as-is. If `OPENROUTER_API_KEY` is set, it overrides any incoming `Authorization` header.

## OpenCode example

Global config at `~/.config/opencode/opencode.jsonc` (or `opencode.json`):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "openrouter": {
      "options": {
        "baseURL": "https://example.workers.dev/api/v1",
        "headers": {
          "X-Relay-Token": "863d2c...6c43",
        },
      },
    },
  },
}
```

Replace the URL and `X-Relay-Token` with your values. After which, connect to OpenRouter normally using `/connect`.
