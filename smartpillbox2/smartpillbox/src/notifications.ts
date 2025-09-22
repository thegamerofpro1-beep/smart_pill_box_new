import * as Notifications from 'expo-notifications';
export async function ensurePermissions(){
  const p = await Notifications.getPermissionsAsync();
  if(p.status !== 'granted') await Notifications.requestPermissionsAsync();
}
export async function scheduleDaily(id:number, hour:number, minute:number, title:string){
  try{ await Notifications.cancelScheduledNotificationAsync(String(id)); }catch{}
  await Notifications.scheduleNotificationAsync({
    identifier: String(id),
    content: { title, body: 'It’s time to take your medication.' },
    trigger: { hour, minute, repeats: true }
  });
}
