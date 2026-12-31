export async function onRequestPost({request,env}) {
  const error=status=>new Response(null,{status});
  if(request.headers.get('Origin')!==new URL(request.url).origin ||
    !request.headers.get('Content-Type')?.startsWith('application/json')) return error(403);
  if(Number(request.headers.get('Content-Length')||Infinity)>16000) return error(413);
  const data=await request.json().catch(()=>null);
  if(!data || data.website || !['name','email','message'].every(k=>typeof data[k]==='string'&&data[k].trim())) return error(400);
  const {name,email,message}=data;
  if(name.length>100 || message.length>3000 || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return error(400);
  const key='limit:'+request.headers.get('CF-Connecting-IP');
  if(await env.MESSAGES.get(key))return error(429);
  await env.MESSAGES.put(key,'1',{expirationTtl:90});
  await env.MESSAGES.put('mail:'+new Date().toISOString()+':'+crypto.randomUUID(),JSON.stringify({name,email,message}));
  return error(201);
}