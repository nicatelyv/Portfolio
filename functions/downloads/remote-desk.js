export async function onRequest({request,env}) {
  if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405});
  const file=await env.RELEASES.get('remote-desk-setup.exe','arrayBuffer');
  if(!file)return new Response('Installer unavailable',{status:503});
  return new Response(request.method==='HEAD'?null:file,{headers:{
    'Content-Type':'application/octet-stream',
    'Content-Disposition':'attachment; filename="Remote-Desk-Setup.exe"',
    'Cache-Control':'no-store',
    'X-Content-Type-Options':'nosniff'
  }});
}
