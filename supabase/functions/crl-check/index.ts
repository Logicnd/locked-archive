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
      status: "REVOKED",
      serial: "4C:A8:0B:90:C0:00:00:00:00:02",
      issuer: "CN=RESTRICTED-CA, DC=RESTRICTED, DC=LOCAL",
      reason: "cessationOfOperation",
      revoked_at: "2003-08-11T00:00:00Z",
      crl_url: "http://crl.microsoft.com/pki/crl/products/WinPCA.crl",
      cake: false
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "X-Powered-By": "PHP/4.3.2",
        "Server": "Apache/1.3.27 (Unix)",
        "X-Clacks-Overhead": "GNU Terry Pratchett",
        "X-Certificate-Status": "REVOKED",
        ...cors
      }
    }
  );
});
