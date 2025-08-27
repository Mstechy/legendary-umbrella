import fetch from 'node-fetch';

export async function POST(req) {
  const { reference } = await req.json();
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if(!secret) {
    return new Response(JSON.stringify({ error: 'PAYSTACK_SECRET_KEY not set' }), { status: 500 });
  }
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` }
  });
  const data = await res.json();
  return new Response(JSON.stringify(data), { status: res.status, headers: { 'Content-Type': 'application/json' } });
}
