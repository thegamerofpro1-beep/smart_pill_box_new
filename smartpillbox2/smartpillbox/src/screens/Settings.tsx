
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Alert } from 'react-native';
import { clearRole, getRole } from '../storage';

export default function Settings({ navigation }: any){
  const [userRole, setUserRole] = useState<'patient'|'caregiver'|null>(null);
  
  useEffect(() => {
    const loadRole = async () => {
      const role = await getRole();
      setUserRole(role);
    };
    loadRole();
  }, []);
  
  const showRole = async ()=>{ const r = await getRole(); Alert.alert('Role', r ?? 'not set'); };
  
  const logout = async () => {
    Alert.alert(
      'Logout',
      'This will log you out and return to the role selection screen.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: async () => {
          await clearRole();
          navigation.reset({ index: 0, routes: [{ name: 'Onboarding' }] });
        }}
      ]
    );
  };
  
  const reset = async ()=>{ await clearRole(); Alert.alert('Reset', 'Restart the app to see onboarding again.'); };
  return (
    <View style={{ flex:1, backgroundColor:'black', padding:16 }}>
      <Text style={{ color:'white', fontSize:20, fontWeight:'700', marginBottom:12 }}>Settings</Text>
      
      <View style={{ backgroundColor:'#0f0f0f', borderRadius:12, padding:12, marginBottom:16 }}>
        <Text style={{ color:'#bbb', fontSize:12, marginBottom:4 }}>Current Role</Text>
        <Text style={{ color:'white', fontSize:16, fontWeight:'600', textTransform:'capitalize' }}>
          {userRole || 'Not set'}
        </Text>
      </View>
      
      {userRole === 'caregiver' && (
        <Pressable onPress={logout} style={{ backgroundColor:'#34c759', padding:14, borderRadius:12, marginBottom:10 }}>
          <Text style={{ color:'black', fontWeight:'600', textAlign:'center' }}>Switch to Patient View</Text>
        </Pressable>
      )}
      
      <Pressable onPress={showRole} style={{ backgroundColor:'#111', padding:14, borderRadius:12, marginBottom:10 }}>
        <Text style={{ color:'white' }}>Show current role</Text>
      </Pressable>
      
      <Pressable onPress={reset} style={{ backgroundColor:'#111', padding:14, borderRadius:12 }}>
        <Text style={{ color:'#ff5555' }}>Reset onboarding</Text>
      </Pressable>
    </View>
  );
}
