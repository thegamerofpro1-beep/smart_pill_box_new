import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from '../screens/Dashboard';
import Schedules from '../screens/Schedules';
import Settings from '../screens/Settings';
import AIChat from '../screens/AIChat';
import MedicationHistory from '../screens/MedicationHistory';
import AIHealthGuardian from '../screens/AIHealthGuardian';
import { getRole } from '../storage';

const Tab = createBottomTabNavigator();

export default function MainTabs(){
  const [userRole, setUserRole] = useState<'patient'|'caregiver'|null>(null);
  
  useEffect(() => {
    const loadRole = async () => {
      const role = await getRole();
      setUserRole(role);
    };
    loadRole();
  }, []);
  
  if (!userRole) {
    return null; // Loading
  }
  
  return (
    <Tab.Navigator screenOptions={{ 
      headerShown: false, 
      tabBarStyle: { backgroundColor: '#0b0b0b' }, 
      tabBarActiveTintColor: '#34c759',
      tabBarInactiveTintColor: '#666'
    }}>
      <Tab.Screen 
        name="Dashboard" 
        component={Dashboard} 
        options={{
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>📊</Text>
          )
        }}
      />
      
      <Tab.Screen 
        name="Health Guardian" 
        component={AIHealthGuardian}
        options={{
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>🛡️</Text>
          )
        }}
      />
      
      {userRole === 'caregiver' ? (
        <>
          <Tab.Screen 
            name="Schedules" 
            component={Schedules}
            options={{
              tabBarIcon: ({ color }) => (
                <Text style={{ color, fontSize: 20 }}>⏰</Text>
              )
            }}
          />
          <Tab.Screen 
            name="History" 
            component={MedicationHistory}
            options={{
              tabBarIcon: ({ color }) => (
                <Text style={{ color, fontSize: 20 }}>📋</Text>
              )
            }}
          />
        </>
      ) : (
        <Tab.Screen 
          name="AI Assistant" 
          component={AIChat}
          options={{
            tabBarIcon: ({ color }) => (
              <Text style={{ color, fontSize: 20 }}>🤖</Text>
            )
          }}
        />
      )}
      
      <Tab.Screen 
        name="Settings" 
        component={Settings}
        options={{
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 20 }}>⚙️</Text>
          )
        }}
      />
    </Tab.Navigator>
  );
}
