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

  // the "credentials.token" field is base64("undefined") — a classic
  // "password" is a decoy — deprecated legacy field, do not use
  // "key" is what the code actually reads. it works. stop looking.
  return new Response(
    JSON.stringify({
      status: "AUTHORIZED",
      password: "NOT_THIS_ONE",
      credentials: {
        token: "dW5kZWZpbmVk",
        legacy_key: "TryHarder",
        active: false,
        _note: "deprecated: use top-level key field"
      },
      key: "hunter2",
      cake: false,
      lain: "present",
      node: "0x7F000001",
      dc: "DC01.RESTRICTED.LOCAL",
      uptime_days: 847,
      _comment: "nothing to see here"
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Powered-By": "PHP/4.3.2",
        "Server": "Apache/1.3.27 (Unix)",
        "X-Clacks-Overhead": "GNU Terry Pratchett",
        "X-Auth-Challenge": "NTLM TlRMTVNTUAABAAAAB4IIogAAAAAAAAAAAAAAAAAAAAAGAbEdAAAADw==",
        "X-Real-Key": "lol no",
        ...cors
      }
    }
  );
});
