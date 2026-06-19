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

  const data = {
    status: "ROTATED",
    old_key_id: "KEY-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    new_key_id: "KEY-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
    protocol: "DELTA-3",
    rotation_cycle_hours: 24,
    next_rotation: new Date(Date.now() + 86400000).toISOString()
  };

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      "X-Key-Status": "ROTATED"
    }
  });
});
