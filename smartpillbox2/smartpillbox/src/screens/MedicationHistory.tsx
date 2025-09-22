import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, RefreshControl, Pressable, Alert } from 'react-native';
import { getMedicationHistory, generateTodaysMedications, MedicationEntry, getMedicationNames, markMedicationTaken } from '../storage';

export default function MedicationHistory() {
  const [history, setHistory] = useState<MedicationEntry[]>([]);
  const [todaysMeds, setTodaysMeds] = useState<MedicationEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [medicationNames, setMedicationNames] = useState<any>({});

  const loadData = async () => {
    try {
      const [historyData, todaysData, names] = await Promise.all([
        getMedicationHistory(),
        generateTodaysMedications(),
        getMedicationNames()
      ]);
      
      setHistory(historyData.slice(-50)); // Last 50 entries
      setTodaysMeds(todaysData);
      setMedicationNames(names);
    } catch (error) {
      console.error('Error loading medication data:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const getAdherenceStats = () => {
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    
    const recentEntries = history.filter(entry => 
      new Date(entry.date) >= last7Days
    );
    
    const totalDoses = recentEntries.length;
    const takenDoses = recentEntries.filter(entry => entry.taken).length;
    const adherenceRate = totalDoses > 0 ? (takenDoses / totalDoses) * 100 : 0;
    
    return {
      totalDoses,
      takenDoses,
      adherenceRate: Math.round(adherenceRate)
    };
  };

  const stats = getAdherenceStats();

  const HistoryCard = ({ entry }: { entry: MedicationEntry }) => (
    <View style={{
      backgroundColor: '#111',
      padding: 14,
      borderRadius: 12,
      marginBottom: 8,
      borderLeftWidth: 4,
      borderLeftColor: entry.taken ? '#34c759' : '#ff5555'
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
          {entry.medicationName}
        </Text>
        <Text style={{
          color: entry.taken ? '#34c759' : '#ff5555',
          fontSize: 12,
          fontWeight: '600'
        }}>
          {entry.taken ? '✓ TAKEN' : '✗ MISSED'}
        </Text>
      </View>
      
      <Text style={{ color: '#aaa', fontSize: 12, marginTop: 4 }}>
        Compartment {entry.compartmentId} • {entry.date}
      </Text>
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
        <Text style={{ color: '#bbb', fontSize: 12 }}>
          Scheduled: {entry.scheduledTime}
        </Text>
        {entry.takenTime && (
          <Text style={{ color: '#bbb', fontSize: 12 }}>
            Taken: {entry.takenTime}
          </Text>
        )}
      </View>
    </View>
  );

  const markAsTaken = async (entryId: string) => {
    try {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      await markMedicationTaken(entryId, timeString);
      await loadData(); // Refresh data
      Alert.alert('Success', 'Medication marked as taken!');
    } catch (error) {
      Alert.alert('Error', 'Failed to mark medication as taken');
    }
  };

  const TodayCard = ({ entry }: { entry: MedicationEntry }) => (
    <View style={{
      backgroundColor: '#0f0f0f',
      padding: 12,
      borderRadius: 10,
      marginRight: 12,
      minWidth: 140,
      borderWidth: 1,
      borderColor: entry.taken ? '#34c759' : '#333'
    }}>
      <Text style={{ color: 'white', fontSize: 14, fontWeight: '600' }}>
        {entry.medicationName}
      </Text>
      <Text style={{ color: '#aaa', fontSize: 12, marginTop: 2 }}>
        {entry.scheduledTime}
      </Text>
      
      {entry.taken ? (
        <Text style={{
          color: '#34c759',
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4
        }}>
          ✓ Taken at {entry.takenTime}
        </Text>
      ) : (
        <Pressable
          onPress={() => markAsTaken(entry.id)}
          style={{
            backgroundColor: '#34c759',
            padding: 6,
            borderRadius: 6,
            marginTop: 6
          }}
        >
          <Text style={{
            color: 'black',
            fontSize: 10,
            fontWeight: '600',
            textAlign: 'center'
          }}>
            Mark Taken
          </Text>
        </Pressable>
      )}
    </View>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: 'black' }}
      contentContainerStyle={{ padding: 16 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#34c759" />}
    >
      <Text style={{ color: 'white', fontSize: 20, fontWeight: '700', marginBottom: 16 }}>
        Medication Tracking
      </Text>

      {/* Adherence Stats with Visual Chart */}
      <View style={{ backgroundColor: '#0f0f0f', borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <Text style={{ color: '#bbb', fontSize: 12, marginBottom: 8 }}>7-Day Adherence Rate</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <Text style={{
            color: stats.adherenceRate >= 80 ? '#34c759' : stats.adherenceRate >= 60 ? '#ff9500' : '#ff5555',
            fontSize: 32,
            fontWeight: '800',
            marginRight: 16
          }}>
            {stats.adherenceRate}%
          </Text>
          
          {/* Simple Bar Chart */}
          <View style={{ flex: 1 }}>
            <View style={{
              height: 8,
              backgroundColor: '#333',
              borderRadius: 4,
              overflow: 'hidden'
            }}>
              <View style={{
                height: '100%',
                width: `${stats.adherenceRate}%`,
                backgroundColor: stats.adherenceRate >= 80 ? '#34c759' : stats.adherenceRate >= 60 ? '#ff9500' : '#ff5555',
                borderRadius: 4
              }} />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
              <Text style={{ color: '#666', fontSize: 8 }}>0%</Text>
              <Text style={{ color: '#666', fontSize: 8 }}>50%</Text>
              <Text style={{ color: '#666', fontSize: 8 }}>100%</Text>
            </View>
          </View>
        </View>
        <Text style={{ color: '#aaa', fontSize: 12 }}>
          {stats.takenDoses} of {stats.totalDoses} doses taken
        </Text>
      </View>

      {/* Today's Medications */}
      <Text style={{ color: 'white', fontSize: 18, fontWeight: '600', marginBottom: 12 }}>
        Today's Schedule
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 20 }}
      >
        {todaysMeds.map((med) => (
          <TodayCard key={med.id} entry={med} />
        ))}
      </ScrollView>

      {/* Recent History */}
      <Text style={{ color: 'white', fontSize: 18, fontWeight: '600', marginBottom: 12 }}>
        Recent History
      </Text>
      
      {history.length === 0 ? (
        <View style={{ backgroundColor: '#0f0f0f', borderRadius: 12, padding: 20, alignItems: 'center' }}>
          <Text style={{ color: '#666', textAlign: 'center' }}>
            No medication history yet.{'\n'}History will appear as medications are scheduled and taken.
          </Text>
        </View>
      ) : (
        history.reverse().map((entry) => (
          <HistoryCard key={entry.id} entry={entry} />
        ))
      )}
    </ScrollView>
  );
}