
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, Alert, ScrollView } from 'react-native';
import { CompartmentSchedule, defaultSchedules, fetchSchedules, setSchedule } from '../api';
import { ensurePermissions, scheduleDaily } from '../notifications';
import { updateMedicationName, setCurrentSchedules } from '../storage';

const Row = ({ sched, onChange }:{ sched:CompartmentSchedule; onChange:(s:CompartmentSchedule)=>void }) => (
  <View style={{ padding:12, borderRadius:12, backgroundColor:'#111', marginBottom:12 }}>
    <Text style={{ color:'#aaa', marginBottom:6 }}>Compartment {sched.id}</Text>
    <TextInput
      value={sched.name}
      onChangeText={t=>onChange({ ...sched, name:t })}
      placeholder="Medication name"
      placeholderTextColor="#666"
      style={{ color:'white', borderWidth:1, borderColor:'#333', borderRadius:8, padding:10, marginBottom:10 }}
    />
    <View style={{ flexDirection:'row', alignItems:'center' }}>
      <Text style={{ color:'#ddd', marginRight:8 }}>Time (24h)</Text>
      <TextInput
        keyboardType="number-pad"
        value={String(sched.hour).padStart(2,'0')}
        onChangeText={t=>onChange({ ...sched, hour: Math.max(0, Math.min(23, parseInt(t||'0',10))) })}
        style={{ color:'white', width:50, borderWidth:1, borderColor:'#333', borderRadius:8, textAlign:'center', marginRight:6, paddingVertical:6 }}
      />
      <Text style={{ color:'#666', marginRight:6 }}>:</Text>
      <TextInput
        keyboardType="number-pad"
        value={String(sched.minute).padStart(2,'0')}
        onChangeText={t=>onChange({ ...sched, minute: Math.max(0, Math.min(59, parseInt(t||'0',10))) })}
        style={{ color:'white', width:50, borderWidth:1, borderColor:'#333', borderRadius:8, textAlign:'center', paddingVertical:6 }}
      />
    </View>
  </View>
);

export default function Schedules(){
  const [rows,setRows] = useState<CompartmentSchedule[]>(defaultSchedules());
  const [saving,setSaving] = useState(false);

  useEffect(()=>{ (async()=>{
    try{ setRows(await fetchSchedules()); }catch{}
    await ensurePermissions();
  })(); },[]);

  const update=(i:number, s:CompartmentSchedule)=>{ const n=rows.slice(); n[i]=s; setRows(n); };

  const saveAll = async () => {
    try{
      setSaving(true);
      await ensurePermissions();
      
      // Save schedules locally for medication tracking
      await setCurrentSchedules(rows.map(r => ({
        id: r.id,
        hour: r.hour,
        minute: r.minute,
        name: r.name
      })));
      
      for(const r of rows){
        // Save to device (if available)
        try {
          await setSchedule(r);
        } catch (error) {
          console.log('Device offline - schedules saved locally only');
        }
        
        // Save medication name locally
        await updateMedicationName(r.id, r.name);
        
        // Schedule notification
        await scheduleDaily(r.id, r.hour, r.minute, `${r.name}`);
      }
      
      Alert.alert('Saved', 'Schedules updated and notifications set.');
    }catch(e:any){
      Alert.alert('Error', String(e?.message ?? e));
    }finally{
      setSaving(false);
    }
  };

  return (
    <ScrollView style={{ flex:1, backgroundColor:'black' }} contentContainerStyle={{ padding:16 }}>
      <Text style={{ color:'white', fontSize:20, fontWeight:'700', marginBottom:12 }}>Schedules</Text>
      {rows.map((r,i)=>(<Row key={r.id} sched={r} onChange={s=>update(i,s)} />))}
      <Pressable disabled={saving} onPress={saveAll} style={{ opacity:saving?0.6:1, backgroundColor:'#34c759', padding:14, borderRadius:10, marginTop:8 }}>
        <Text style={{ color:'black', textAlign:'center', fontWeight:'700' }}>{saving?'Saving…':'Save all'}</Text>
      </Pressable>
    </ScrollView>
  );
}
