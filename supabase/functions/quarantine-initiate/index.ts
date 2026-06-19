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
    status: "QUARANTINE_PENDING",
    protocol: "LOCKDOWN-9",
    node: "0x7F3A",
    timestamp: new Date().toISOString(),
    message: "MULTIPLE_FAILED_ATTEMPTS_DETECTED",
    grace_period_seconds: 300,
    action_required: "WAIT OR CONTACT_ADMIN"
  };

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders,
      "X-Quarantine-Status": "PENDING"
    }
  });
});
