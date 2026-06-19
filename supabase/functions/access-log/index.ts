import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: cors });
  }

  const body = await req.json().catch(() => ({}));

  return new Response(
    JSON.stringify({
      logged: true,
      record_id: `EVT-${Date.now().toString(36).toUpperCase()}`,
      status: body.status ?? "UNKNOWN",
      timestamp: new Date().toISOString(),
      sealed: true
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Powered-By": "PHP/4.3.2",
        "Server": "Apache/1.3.27 (Unix)",
        "X-Clacks-Overhead": "GNU Terry Pratchett",
        "X-Record-Status": "SEALED",
        ...cors
      }
    }
  );
});
