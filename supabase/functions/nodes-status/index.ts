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

  return new Response(
    JSON.stringify({
      nodes: [
        { id: "0x7F000001", hostname: "WORKSTATION01", status: "ACTIVE", region: "NORTH_AMERICA" },
        { id: "0x2B9C4E11", hostname: "GIBSON",        status: "COMPROMISED", region: "UNKNOWN" },
        { id: "0x4D8EF302", hostname: "THE_WIRED",     status: "ALWAYS_ON",  region: "NOWHERE" },
        { id: "0x1A5F9900", hostname: "SHODAN",        status: "OFFLINE",    region: "CYBERSPACE" }
      ],
      grid_status: "DEGRADED",
      active_protocols: 7,
      timestamp: new Date().toISOString()
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Powered-By": "PHP/4.3.2",
        "Server": "Apache/1.3.27 (Unix)",
        "X-Clacks-Overhead": "GNU Terry Pratchett",
        "X-Grid-Status": "DEGRADED",
        ...cors
      }
    }
  );
});
