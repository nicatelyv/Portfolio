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
 const [weather,user,events]=await Promise.all([
  get('https://api.open-meteo.com/v1/forecast?latitude=40.4093&longitude=49.8671&current=temperature_2m'),
  get('https://api.github.com/users/nicatelyv'),
  get('https://api.github.com/users/nicatelyv/events/public?per_page=100')
 ]);
 const days=Array(28).fill(0);
 const day=ms=>Math.floor((ms+14400000)/86400000);
 for(const e of events||[]){
  const i=27-day(Date.now())+day(Date.parse(e.created_at));
  if(i>=0&&i<28)days[i]++;
 }
 const response=Response.json({temperature:weather?.current?.temperature_2m,repos:user?.public_repos,days:events?days:null},{headers:{'Cache-Control':'public,max-age=600'}});
 waitUntil(cache.put(key,response.clone()));
 return response;
}