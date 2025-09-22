import AsyncStorage from '@react-native-async-storage/async-storage';

const ROLE_KEY = 'pillbox.role';
const MEDICATION_NAMES_KEY = 'pillbox.medication_names';
const MEDICATION_HISTORY_KEY = 'pillbox.medication_history';
const PAIRED_DEVICE_KEY = 'pillbox.paired_device';

export type MedicationNames = {
  [compartmentId: string]: string;
};

export type MedicationEntry = {
  id: string;
  compartmentId: number;
  medicationName: string;
  scheduledTime: string;
  takenTime?: string;
  taken: boolean;
  date: string;
};

export type PairedDevice = {
  id: string;
  pairingMethod: 'qr' | 'manual';
  pairedAt: string;
  lastSeen?: string;
};

// Role management
export async function setRole(role: 'patient' | 'caregiver') {
  await AsyncStorage.setItem(ROLE_KEY, role);
}

export async function getRole() {
  const v = await AsyncStorage.getItem(ROLE_KEY);
  return (v === 'patient' || v === 'caregiver') ? v : null;
}

export async function clearRole() {
  await AsyncStorage.removeItem(ROLE_KEY);
}

// Device pairing management
export async function setPairedDevice(device: PairedDevice) {
  await AsyncStorage.setItem(PAIRED_DEVICE_KEY, JSON.stringify(device));
}

export async function getPairedDevice(): Promise<PairedDevice | null> {
  const data = await AsyncStorage.getItem(PAIRED_DEVICE_KEY);
  return data ? JSON.parse(data) : null;
}

export async function clearPairedDevice() {
  await AsyncStorage.removeItem(PAIRED_DEVICE_KEY);
}

export async function updateDeviceLastSeen() {
  const device = await getPairedDevice();
  if (device) {
    device.lastSeen = new Date().toISOString();
    await setPairedDevice(device);
  }
}

// Medication names management
export async function setMedicationNames(names: MedicationNames) {
  await AsyncStorage.setItem(MEDICATION_NAMES_KEY, JSON.stringify(names));
}

export async function getMedicationNames(): Promise<MedicationNames> {
  const data = await AsyncStorage.getItem(MEDICATION_NAMES_KEY);
  return data ? JSON.parse(data) : {
    '1': 'Med 1',
    '2': 'Med 2', 
    '3': 'Med 3',
    '4': 'Med 4'
  };
}

export async function updateMedicationName(compartmentId: number, name: string) {
  const names = await getMedicationNames();
  names[compartmentId.toString()] = name;
  await setMedicationNames(names);
}

// Medication history management
export async function getMedicationHistory(): Promise<MedicationEntry[]> {
  const data = await AsyncStorage.getItem(MEDICATION_HISTORY_KEY);
  return data ? JSON.parse(data) : [];
}

export async function addMedicationEntry(entry: MedicationEntry) {
  const history = await getMedicationHistory();
  history.push(entry);
  await AsyncStorage.setItem(MEDICATION_HISTORY_KEY, JSON.stringify(history));
}

export async function markMedicationTaken(entryId: string, takenTime: string) {
  const history = await getMedicationHistory();
  const entry = history.find(e => e.id === entryId);
  if (entry) {
    entry.taken = true;
    entry.takenTime = takenTime;
    await AsyncStorage.setItem(MEDICATION_HISTORY_KEY, JSON.stringify(history));
  }
}

// Store current schedules locally
const SCHEDULES_KEY = 'pillbox.current_schedules';

export async function setCurrentSchedules(schedules: any[]) {
  await AsyncStorage.setItem(SCHEDULES_KEY, JSON.stringify(schedules));
}

export async function getCurrentSchedules() {
  const data = await AsyncStorage.getItem(SCHEDULES_KEY);
  return data ? JSON.parse(data) : [
    { id: 1, hour: 8, minute: 0, name: 'Med 1' },
    { id: 2, hour: 12, minute: 0, name: 'Med 2' },
    { id: 3, hour: 18, minute: 0, name: 'Med 3' },
    { id: 4, hour: 22, minute: 0, name: 'Med 4' }
  ];
}

// Add medication (for onboarding initial setup)
export async function addMedication(params: { name: string; compartment: number; times: string[]; dosage: string }) {
  // Update medication names
  await updateMedicationName(params.compartment, params.name);
  
  // Update current schedules with new medication
  const schedules = await getCurrentSchedules();
  const updatedSchedules = schedules.map(schedule => 
    schedule.id === params.compartment 
      ? { ...schedule, name: params.name, hour: parseInt(params.times[0].split(':')[0]), minute: parseInt(params.times[0].split(':')[1]) }
      : schedule
  );
  await setCurrentSchedules(updatedSchedules);
}

export async function generateTodaysMedications(): Promise<MedicationEntry[]> {
  const today = new Date().toISOString().split('T')[0];
  const names = await getMedicationNames();
  const history = await getMedicationHistory();
  
  // Check if today's medications are already generated
  const todaysEntries = history.filter(entry => entry.date === today);
  if (todaysEntries.length > 0) {
    return todaysEntries;
  }
  
  // Generate today's medications based on current schedules
  const schedules = await getCurrentSchedules();
  
  const newEntries: MedicationEntry[] = schedules.map(schedule => ({
    id: `${today}-${schedule.id}`,
    compartmentId: schedule.id,
    medicationName: names[schedule.id.toString()] || schedule.name || `Med ${schedule.id}`,
    scheduledTime: `${schedule.hour.toString().padStart(2, '0')}:${schedule.minute.toString().padStart(2, '0')}`,
    taken: false,
    date: today
  }));
  
  // Add to history
  for (const entry of newEntries) {
    await addMedicationEntry(entry);
  }
  
  return newEntries;
}
