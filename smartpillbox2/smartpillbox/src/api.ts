export const TYPEC_IP = '192.168.0.123'; // <-- change to your Type-C ESP IP
export const CAM_IP   = '192.168.0.35';  // <-- change to your ESP32-CAM IP

async function getJson(path: string){
  const url = `http://${TYPEC_IP}${path}`;
  const res = await fetch(url).catch(()=>null);
  if(!res) return null;
  try{ return await res.json(); }catch{ return null; }
}

export async function fetchStatus(){ return (await getJson('/api/status')) ?? { ok:false }; }
export async function fetchCounts(){ return (await getJson('/api/counts')) ?? { c1:0,c2:0,c3:0,c4:0 }; }

export type CompartmentSchedule = { id:1|2|3|4; name:string; hour:number; minute:number };

export async function fetchSchedules(): Promise<CompartmentSchedule[]> {
  const data = await getJson('/api/schedules');
  return data?.schedules ?? defaultSchedules();
}

export async function setSchedule(s: CompartmentSchedule){
  const q = `id=${s.id}&name=${encodeURIComponent(s.name)}&hour=${s.hour}&minute=${s.minute}`;
  const url = `http://${TYPEC_IP}/api/set_schedule?${q}`;
  await fetch(url).catch(()=>{});
}

export function snapshotUrl(){ return `http://${CAM_IP}/cam-lo.jpg?ts=${Date.now()}`; }

export function defaultSchedules(): CompartmentSchedule[] {
  return [
    { id:1, name:'Med 1', hour:8, minute:0 },
    { id:2, name:'Med 2', hour:12, minute:0 },
    { id:3, name:'Med 3', hour:18, minute:0 },
    { id:4, name:'Med 4', hour:22, minute:0 },
  ];
}
