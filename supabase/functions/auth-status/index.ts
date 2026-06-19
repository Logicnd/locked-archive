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
    key: "OBSIDIAN_7X",
    status: "ACTIVE",
    protocol: "ALPHA-7",
    node: "0x7F3A",
    last_sync: new Date().toISOString(),
    message: "DO_NOT_SHARE_THIS_KEY"
  };

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      "X-Protocol": "ALPHA-7",
      "X-Node": "0x7F3A"
    }
  });
});
