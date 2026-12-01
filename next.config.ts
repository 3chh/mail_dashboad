import type { NextConfig } from "next";

function getAllowedDevOrigins() {
  const origins = new Set<string>(["localhost", "localhost:3000", "127.0.0.1", "127.0.0.1:3000", "https://verse-hamster-jailbreak.ngrok-free.dev"]);
  const candidates = [process.env.APP_PUBLIC_URL, process.env.NEXTAUTH_URL, process.env.APP_URL];

  for (const candidate of candidates) {
    if (!candidate) {
      continue;
    }

    try {
      const parsed = new URL(candidate);

      if (parsed.host) {
        origins.add(parsed.host);
      }

      if (parsed.hostname) {
        origins.add(parsed.hostname);
      }
    } catch {
      // Ignore invalid env values in local development.
    }
  }

  return Array.from(origins);
}

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: getAllowedDevOrigins(),
};

export default nextConfig;
