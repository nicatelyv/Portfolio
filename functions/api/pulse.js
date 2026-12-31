export async function onRequestGet({request,waitUntil}) {
 const cache=caches.default;
 const key=new Request(new URL('/api/pulse',request.url));
 const hit=await cache.match(key);
 if(hit)return hit;
 async function get(url){
  try{
   const res=await fetch(url,{headers:{'User-Agent':'nicat-portfolio'},signal:AbortSignal.timeout(4500)});
   if(res.ok)return await res.json();
  }catch{}
 }
 const weather=await get('https://api.open-meteo.com/v1/forecast?latitude=40.4093&longitude=49.8671&current=temperature_2m');
 const response=Response.json({temperature:weather?.current?.temperature_2m},{headers:{'Cache-Control':'public,max-age=600'}});
 waitUntil(cache.put(key,response.clone()));
 return response;
}