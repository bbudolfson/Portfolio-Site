// Site-wide password gate (HTTP Basic Auth) for the Netlify deploy.
// Any username works; the password must match the SITE_PASSWORD env var
// set in Netlify (Site configuration → Environment variables).
// To remove the gate, delete this file and redeploy.

const REALM = 'Basic realm="Portfolio", charset="UTF-8"';

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function suppliedPassword(request) {
  const header = request.headers.get("authorization") || "";
  const [scheme, encoded] = header.split(" ");
  if (scheme !== "Basic" || !encoded) return null;
  try {
    const decoded = new TextDecoder().decode(
      Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0)),
    );
    return decoded.slice(decoded.indexOf(":") + 1);
  } catch {
    return null;
  }
}

export default async (request, context) => {
  const password = Netlify.env.get("SITE_PASSWORD");
  if (!password) {
    // Fail closed: never serve the site unprotected by accident.
    return new Response("Site password is not configured.", { status: 503 });
  }

  const supplied = suppliedPassword(request);
  if (supplied !== null && safeEqual(supplied, password)) {
    return context.next();
  }

  return new Response("Password required.", {
    status: 401,
    headers: { "WWW-Authenticate": REALM, "Cache-Control": "no-store" },
  });
};

export const config = { path: "/*" };
