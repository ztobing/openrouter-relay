export default {
  async fetch(request, env) {
    const UPSTREAM = env.UPSTREAM_BASE_URL || "https://openrouter.ai";
    // Optional shared secret so random visitors cannot burn your credits.
    if (
      env.RELAY_TOKEN &&
      request.headers.get("X-Relay-Token") !== env.RELAY_TOKEN
    ) {
      return new Response("Forbidden", { status: 403 });
    }

    const incoming = new URL(request.url);
    const base = UPSTREAM.replace(/\/$/, "");
    const target = new URL(base + incoming.pathname + incoming.search);

    const headers = new Headers(request.headers);
    headers.delete("x-relay-token");
    if (env.OPENROUTER_API_KEY) {
      headers.set("Authorization", `Bearer ${env.OPENROUTER_API_KEY}`);
    }

    const hasBody = !["GET", "HEAD"].includes(request.method);
    return fetch(target, {
      method: request.method,
      headers,
      body: hasBody ? request.body : undefined,
      redirect: "manual",
    });
  },
};
