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
    stream: "ACTIVE",
    satellites: ["SAT-7A", "SAT-9B", "SAT-3C"],
    coverage: "GLOBAL",
    encryption: "AES-256-GCM",
    timestamp: new Date().toISOString(),
    signal_strength: Math.floor(Math.random() * 20 + 80) + "%"
  };

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      "X-Stream": "ACTIVE"
    }
  });
});
