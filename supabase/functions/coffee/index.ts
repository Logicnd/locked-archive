import "jsr:@supabase/functions-js/edge-runtime.d.ts";

// RFC 2324 — Hyper Text Coffee Pot Control Protocol
// https://tools.ietf.org/html/rfc2324

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS, BREW, WHEN",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: cors });
  }

  return new Response(
    JSON.stringify({
      error: "I'm a teapot",
      message: "This server is a teapot, not a coffee pot.",
      rfc: 2324,
      short: true,
      stout: true
    }),
    {
      status: 418,
      headers: {
        "Content-Type": "application/json",
        "X-Powered-By": "PHP/4.3.2",
        "Server": "Apache/1.3.27 (Unix)",
        "X-Clacks-Overhead": "GNU Terry Pratchett",
        ...cors
      }
    }
  );
});
