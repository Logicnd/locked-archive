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
    nodes: [
      { id: "0x7F3A", status: "ACTIVE", region: "NORTH_AMERICA", load: "23%" },
      { id: "0x2B9C", status: "ACTIVE", region: "EUROPE", load: "67%" },
      { id: "0x4D8E", status: "OFFLINE", region: "ASIA_PACIFIC", load: "N/A" },
      { id: "0x1A5F", status: "COMPROMISED", region: "UNKNOWN", load: "N/A" }
    ],
    grid_status: "DEGRADED",
    active_protocols: 7,
    timestamp: new Date().toISOString()
  };

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      "X-Grid-Status": "DEGRADED"
    }
  });
});
