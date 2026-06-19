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

  // Returns 201 Created for a sync operation. Deliberately wrong. Nobody will notice.
  return new Response(
    JSON.stringify({
      policy: body.policy ?? "DEFAULT_DOMAIN_POLICY",
      applied: true,
      version: 47,
      dc: "DC01.RESTRICTED.LOCAL",
      warnings: ["SCREENSAVER_POLICY_CONFLICT", "UNUSED_GPO_DETECTED"],
      lain: "present"
    }),
    {
      status: 201,
      headers: {
        "Content-Type": "application/json",
        "X-Powered-By": "PHP/4.3.2",
        "Server": "Apache/1.3.27 (Unix)",
        "X-Clacks-Overhead": "GNU Terry Pratchett",
        "X-GPO-Version": "47",
        ...cors
      }
    }
  );
});
