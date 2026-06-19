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
    status: "LOGGED",
    error_id: "ERR-" + Date.now().toString(36).toUpperCase(),
    node: "0x7F3A",
    timestamp: new Date().toISOString(),
    message: "SYSTEM_FAULT_RECORDED",
    auto_repair_attempted: true
  };

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      "X-Error-Status": "RECORDED"
    }
  });
});
