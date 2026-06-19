import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const body = await req.json().catch(() => ({}));

  const data = {
    logged: true,
    record_id: `LOG-${Date.now().toString(36).toUpperCase()}`,
    node: body.node || "0x7F3A",
    timestamp: new Date().toISOString(),
    status: body.status || "UNKNOWN"
  };

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      "X-Record-Status": "SEALED"
    }
  });
});
