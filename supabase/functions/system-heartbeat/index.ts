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

  // 204 No Content — intentionally returning a body anyway
  return new Response(
    JSON.stringify({
      alive: true,
      node: "0x7F000001",
      uptime_days: 847,
      load: [0.42, 0.38, 0.41],
      timestamp: new Date().toISOString()
    }),
    {
      status: 204,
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
