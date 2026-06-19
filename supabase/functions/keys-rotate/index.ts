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

  const id = () => Math.random().toString(36).substring(2, 8).toUpperCase();

  return new Response(
    JSON.stringify({
      status: "ROTATED",
      old_key_id: `KEY-${id()}`,
      new_key_id: `KEY-${id()}`,
      next_rotation: new Date(Date.now() + 86400000).toISOString(),
      sudo: "make me a sandwich"
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Powered-By": "PHP/4.3.2",
        "Server": "Apache/1.3.27 (Unix)",
        "X-Clacks-Overhead": "GNU Terry Pratchett",
        "X-Key-Status": "ROTATED",
        ...cors
      }
    }
  );
});
