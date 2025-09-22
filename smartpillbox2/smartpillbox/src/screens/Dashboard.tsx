import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Image, ScrollView, RefreshControl, Pressable } from 'react-native';
import { fetchCounts, fetchStatus, snapshotUrl } from '../api';
import { getMedicationNames, getRole, MedicationNames, getCurrentSchedules, generateTodaysMedications, markMedicationTaken } from '../storage';
import { useLanguage } from '../localization';
export default function Dashboard(){
  const { t } = useLanguage();
  const [counts,setCounts]=useState({c1:0,c2:0,c3:0,c4:0});
  const [tele,setTele]=useState<any>({ ok:false });
  const [imgUri,setImgUri]=useState<string|undefined>();
  const [refreshing,setRefreshing]=useState(false);
  const [medicationNames,setMedicationNames]=useState<MedicationNames>({});
  const [userRole,setUserRole]=useState<'patient'|'caregiver'|null>(null);
  const [todaysMeds, setTodaysMeds] = useState<any[]>([]);
  const [nextDose, setNextDose] = useState<{name: string; time: string; timeUntil: string} | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const load=async()=>{ 
    try {
      // Load medication names and user role (always available)
      const [names, role, todaysMedications] = await Promise.all([
        getMedicationNames(),
        getRole(),
        generateTodaysMedications()
      ]);
      
      setMedicationNames(names);
      setUserRole(role);
      setTodaysMeds(todaysMedications);
      
      // Calculate next dose
      calculateNextDose(todaysMedications);
      
      // Try to fetch device data with fallbacks
      try {
        const countsData = await fetchCounts();
        setCounts(countsData || {c1:0,c2:0,c3:0,c4:0});
      } catch (error) {
        console.log('Device offline - using mock data for counts');
        setCounts({c1:3,c2:7,c3:2,c4:5}); // Demo data when device unavailable
      }
      
      try {
        const statusData = await fetchStatus();
        setTele(statusData || { ok:false, temperature:22, humidity:45 });
      } catch (error) {
        console.log('Device offline - using mock data for telemetry');
        setTele({ ok:false, temperature:22, humidity:45 }); // Demo data
      }
      
      try {
        setImgUri(snapshotUrl());
      } catch (error) {
        console.log('Camera unavailable');
        setImgUri(undefined);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };
  
  const calculateNextDose = (medications: any[]) => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    let nextMed = null;
    let minTimeDiff = Infinity;
    
    for (const med of medications) {
      if (med.taken) continue; // Skip already taken medications
      
      const [hours, minutes] = med.scheduledTime.split(':').map(Number);
      const medTime = hours * 60 + minutes;
      
      let timeDiff = medTime - currentTime;
      if (timeDiff < 0) timeDiff += 24 * 60; // Next day
      
      if (timeDiff < minTimeDiff) {
        minTimeDiff = timeDiff;
        nextMed = {
          name: med.medicationName,
          time: med.scheduledTime,
          timeUntil: formatTimeUntil(minTimeDiff)
        };
      }
    }
    
    setNextDose(nextMed);
  };
  
  const formatTimeUntil = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  };
  
  const handleMarkTaken = async (medId: string) => {
    try {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      await markMedicationTaken(medId, timeString);
      await load(); // Refresh data
    } catch (error) {
      console.error('Error marking medication as taken:', error);
    }
  };
  useEffect(()=>{ 
    load(); 
    // Update time every minute for next dose countdown
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      if (todaysMeds.length > 0) {
        calculateNextDose(todaysMeds);
      }
    }, 60000);
    
    return () => clearInterval(interval);
  },[]);

  const onRefresh=useCallback(async()=>{ setRefreshing(true); await load(); setRefreshing(false); },[]);
  
  const Card=({title,value,status}:{title:string;value:string;status?:'taken'|'pending'|'missed'})=>(
    <View style={{
      backgroundColor:'#111',
      padding:14,
      borderRadius:14,
      marginRight:12,
      minWidth:130,
      borderLeftWidth: status ? 4 : 0,
      borderLeftColor: status === 'taken' ? '#34c759' : status === 'missed' ? '#ff5555' : '#ff9500'
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{color:'#aaa',flex:1}}>{title}</Text>
        {status && (
          <Text style={{ fontSize: 12 }}>
            {status === 'taken' ? '✅' : status === 'missed' ? '❌' : '⏰'}
          </Text>
        )}
      </View>
      <Text style={{color:'white',fontSize:24,fontWeight:'800'}}>{value}</Text>
    </View>
  );

  const TodayMedicationCard = ({ med }: { med: any }) => (
    <View style={{
      backgroundColor: '#0f0f0f',
      borderRadius: 12,
      padding: 12,
      marginRight: 12,
      minWidth: 160,
      borderWidth: 1,
      borderColor: med.taken ? '#34c759' : '#333'
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <Text style={{ color: 'white', fontSize: 14, fontWeight: '600', flex: 1 }}>
          {med.medicationName}
        </Text>
        <Text style={{ fontSize: 20 }}>
          {med.taken ? '✅' : '💊'}
        </Text>
      </View>
      
      <Text style={{ color: '#aaa', fontSize: 12, marginBottom: 8 }}>
        {med.scheduledTime}
      </Text>
      
      {med.taken ? (
        <Text style={{ color: '#34c759', fontSize: 11, fontWeight: '600' }}>
          ✓ Taken at {med.takenTime}
        </Text>
      ) : (
        <Pressable
          onPress={() => handleMarkTaken(med.id)}
          style={{
            backgroundColor: '#34c759',
            padding: 6,
            borderRadius: 6,
            alignItems: 'center'
          }}
        >
          <Text style={{
            color: 'black',
            fontSize: 10,
            fontWeight: '600'
          }}>
            Mark Taken
          </Text>
        </Pressable>
      )}
    </View>
  );

  const NextDoseCard = () => {
    if (!nextDose) return null;
    
    return (
      <View style={{
        backgroundColor: '#1a1a2e',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: '#34c759'
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <Text style={{ fontSize: 24, marginRight: 12 }}>⏰</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
              {t('next_dose_in')} {nextDose.timeUntil}
            </Text>
            <Text style={{ color: '#aaa', fontSize: 12 }}>
              {nextDose.name} at {nextDose.time}
            </Text>
          </View>
        </View>
      </View>
    );
  };
  return (
    <ScrollView style={{flex:1,backgroundColor:'black'}} contentContainerStyle={{padding:16}} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#34c759"/>}>
      <Text style={{color:'white',fontSize:26,fontWeight:'800',marginBottom:12}}>{t('dashboard')}</Text>
      
      {/* Next Dose Countdown */}
      <NextDoseCard />
      
      {/* Today's Medications */}
      <Text style={{color:'white',fontSize:18,fontWeight:'600',marginBottom:12}}>
        {t('today_medications')}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:20}}>
        {todaysMeds.map((med) => (
          <TodayMedicationCard key={med.id} med={med} />
        ))}
      </ScrollView>
      
      {/* Medication Counts */}
      <Text style={{color:'white',fontSize:18,fontWeight:'600',marginBottom:12}}>
        Medication Inventory
      </Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:12}}>
        <Card title={medicationNames['1'] || 'Med 1'} value={String(counts.c1||0)}/>
        <Card title={medicationNames['2'] || 'Med 2'} value={String(counts.c2||0)}/>
      </View>
      <View style={{flexDirection:'row',flexWrap:'wrap',marginBottom:12}}>
        <Card title={medicationNames['3'] || 'Med 3'} value={String(counts.c3||0)}/>
        <Card title={medicationNames['4'] || 'Med 4'} value={String(counts.c4||0)}/>
      </View>
      
      {/* Environment Monitoring */}
      <Text style={{color:'white',fontSize:18,fontWeight:'600',marginBottom:12}}>
        Environment Monitoring
      </Text>
      <View style={{flexDirection:'row',marginBottom:12}}>
        <Card title={t('temperature')} value={`${tele?.temperature??0} °C`}/>
        <Card title={t('humidity')} value={`${tele?.humidity??0} %`}/>
      </View>
      <View style={{backgroundColor:'#0f0f0f',borderRadius:16,padding:12,marginBottom:14}}>
        <Text style={{color:'#bbb',marginBottom:8}}>Camera Feed</Text>
        <View style={{backgroundColor:'#1a1a1a',height:240,borderRadius:12,overflow:'hidden',justifyContent:'center',alignItems:'center'}}>
          {imgUri ? (
            <Image source={{uri:imgUri}} style={{width:'100%',height:'100%'}} onError={() => setImgUri(undefined)} />
          ) : (
            <View style={{alignItems:'center'}}>
              <Text style={{color:'#666',fontSize:40,marginBottom:8}}>📷</Text>
              <Text style={{color:'#666',textAlign:'center'}}>Camera offline{"\n"}Pull to refresh</Text>
            </View>
          )}
        </View>
      </View>
      <View style={{backgroundColor:'#0f0f0f',borderRadius:16,padding:12}}>
        <Text style={{color:'#bbb'}}>Device Status</Text>
        <View style={{flexDirection:'row',alignItems:'center',marginTop:6}}>
          <View style={{
            width:8,
            height:8,
            borderRadius:4,
            backgroundColor: tele?.ok ? '#34c759' : '#ff5555',
            marginRight:8
          }} />
          <Text style={{color:'white'}}>{tele?.ok ? 'Online' : 'Offline (Demo Mode)'}</Text>
        </View>
        {!tele?.ok && (
          <Text style={{color:'#666',fontSize:12,marginTop:4}}>Showing simulated data for demonstration</Text>
        )}
      </View>
    </ScrollView>
  );
}
