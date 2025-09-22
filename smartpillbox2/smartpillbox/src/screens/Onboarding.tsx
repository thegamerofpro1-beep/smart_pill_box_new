import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, TextInput, Alert } from 'react-native';
import { setRole, addMedication, setPairedDevice, PairedDevice } from '../storage';
import { useLanguage, availableLanguages } from '../localization';

export default function Onboarding({ navigation }: any){
  const [step, setStep] = useState<'language' | 'role' | 'pairing' | 'permissions' | 'medication'>('language');
  const [selectedRole, setSelectedRole] = useState<'patient'|'caregiver'|null>(null);
  const [deviceId, setDeviceId] = useState('');
  const [pairingMethod, setPairingMethod] = useState<'qr' | 'manual' | null>(null);
  const [medicationName, setMedicationName] = useState('');
  const [selectedCompartment, setSelectedCompartment] = useState<number | null>(null);
  const { language, setLanguage, t } = useLanguage();

  const LanguageOption = ({ lang }: { lang: typeof availableLanguages[0] }) => (
    <Pressable 
      onPress={() => setLanguage(lang.code)} 
      style={{
        padding: 16,
        borderRadius: 14,
        marginBottom: 12,
        backgroundColor: language === lang.code ? '#34c759' : '#111',
        borderWidth: 1,
        borderColor: language === lang.code ? '#34c759' : '#333'
      }}
    >
      <Text style={{
        color: language === lang.code ? 'black' : 'white',
        fontWeight: '700',
        fontSize: 18
      }}>
        {lang.nativeName}
      </Text>
      <Text style={{
        color: language === lang.code ? 'black' : '#aaa',
        marginTop: 4,
        fontSize: 14
      }}>
        {lang.name}
      </Text>
    </Pressable>
  );

  const RoleOption = ({ value }: { value: 'patient' | 'caregiver' }) => (
    <Pressable 
      onPress={() => setSelectedRole(value)} 
      style={{
        padding: 16,
        borderRadius: 14,
        marginBottom: 12,
        backgroundColor: selectedRole === value ? '#34c759' : '#111',
        borderWidth: 1,
        borderColor: selectedRole === value ? '#34c759' : '#333'
      }}
    >
      <Text style={{
        color: selectedRole === value ? 'black' : 'white',
        fontWeight: '700',
        fontSize: 18
      }}>
        {t(value === 'patient' ? 'patient_role' : 'caregiver_role')}
      </Text>
      <Text style={{
        color: selectedRole === value ? 'black' : '#aaa',
        marginTop: 6,
        fontSize: 14,
        lineHeight: 20
      }}>
        {t(value === 'patient' ? 'patient_role_description' : 'caregiver_role_description')}
      </Text>
    </Pressable>
  );

  const PermissionCard = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
    <View style={{
      backgroundColor: '#111',
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      borderLeftWidth: 4,
      borderLeftColor: '#34c759'
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Text style={{ fontSize: 24, marginRight: 12 }}>{icon}</Text>
        <Text style={{ color: 'white', fontSize: 16, fontWeight: '600', flex: 1 }}>{title}</Text>
      </View>
      <Text style={{ color: '#aaa', fontSize: 14, lineHeight: 20 }}>{description}</Text>
    </View>
  );

  const handleNext = () => {
    if (step === 'language') {
      setStep('role');
    } else if (step === 'role') {
      setStep('pairing');
    } else if (step === 'pairing') {
      setStep('permissions');
    } else if (step === 'permissions') {
      setStep('medication');
    } else {
      finishOnboarding();
    }
  };

  const handlePairDevice = async () => {
    if (pairingMethod === 'qr') {
      // Simulate QR code scanning
      const generatedId = 'SPB-' + Math.random().toString(36).substr(2, 6).toUpperCase();
      setDeviceId(generatedId);
      Alert.alert(t('success'), t('device_paired_successfully'));
    }
  };

  const requestPermissions = async () => {
    try {
      // Request notifications permission
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          console.log('Notification permission granted');
        }
      }
      
      // Request camera/media permissions for QR scanning
      if (navigator.mediaDevices) {
        try {
          await navigator.mediaDevices.getUserMedia({ video: true });
          console.log('Camera permission granted');
        } catch (e) {
          console.log('Camera permission denied');
        }
      }
      
      handleNext();
    } catch (error) {
      console.error('Permission request error:', error);
      handleNext(); // Continue anyway
    }
  };

  const finishOnboarding = async () => {
    if (!selectedRole || !deviceId) return;
    
    // Save role
    await setRole(selectedRole);
    
    // Save paired device
    const pairedDevice: PairedDevice = {
      id: deviceId,
      pairingMethod: pairingMethod || 'manual',
      pairedAt: new Date().toISOString()
    };
    await setPairedDevice(pairedDevice);
    
    // Add initial medication if provided
    if (medicationName && selectedCompartment) {
      await addMedication({
        name: medicationName,
        compartment: selectedCompartment,
        times: ['08:00'], // Default morning dose
        dosage: '1 tablet'
      });
    }
    
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  const canProceed = () => {
    if (step === 'language') return true;
    if (step === 'role') return selectedRole !== null;
    if (step === 'pairing') return deviceId.length > 0; // Must have valid device ID
    if (step === 'permissions') return true;
    if (step === 'medication') return true; // Optional step
    return true;
  };

  const renderStep = () => {
    switch (step) {
      case 'language':
        return (
          <View>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '700', marginBottom: 8, textAlign: 'center' }}>
              {t('language_selection')}
            </Text>
            <Text style={{ color: '#aaa', marginBottom: 32, textAlign: 'center', fontSize: 16 }}>
              {t('choose_language_description')}
            </Text>
            {availableLanguages.map((lang) => (
              <LanguageOption key={lang.code} lang={lang} />
            ))}
          </View>
        );

      case 'role':
        return (
          <View>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '700', marginBottom: 8, textAlign: 'center' }}>
              {t('app_name')}
            </Text>
            <Text style={{ color: '#aaa', marginBottom: 32, textAlign: 'center', fontSize: 16 }}>
              {t('choose_role')}
            </Text>
            <RoleOption value="patient" />
            <RoleOption value="caregiver" />
          </View>
        );

      case 'pairing':
        return (
          <View>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '700', marginBottom: 8, textAlign: 'center' }}>
              {t('device_pairing')}
            </Text>
            <Text style={{ color: '#aaa', marginBottom: 32, textAlign: 'center', fontSize: 16 }}>
              {t('device_pairing_description')}
            </Text>
            
            <Pressable 
              onPress={() => setPairingMethod('qr')} 
              style={{
                padding: 16,
                borderRadius: 14,
                marginBottom: 12,
                backgroundColor: pairingMethod === 'qr' ? '#34c759' : '#111',
                borderWidth: 1,
                borderColor: pairingMethod === 'qr' ? '#34c759' : '#333'
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 24, marginRight: 12 }}>📱</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{
                    color: pairingMethod === 'qr' ? 'black' : 'white',
                    fontWeight: '700',
                    fontSize: 16
                  }}>
                    {t('scan_qr_code')}
                  </Text>
                  <Text style={{
                    color: pairingMethod === 'qr' ? 'black' : '#aaa',
                    fontSize: 14
                  }}>
                    {t('qr_scan_description')}
                  </Text>
                </View>
              </View>
            </Pressable>

            <Pressable 
              onPress={() => setPairingMethod('manual')} 
              style={{
                padding: 16,
                borderRadius: 14,
                marginBottom: 16,
                backgroundColor: pairingMethod === 'manual' ? '#34c759' : '#111',
                borderWidth: 1,
                borderColor: pairingMethod === 'manual' ? '#34c759' : '#333'
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 24, marginRight: 12 }}>⌨️</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{
                    color: pairingMethod === 'manual' ? 'black' : 'white',
                    fontWeight: '700',
                    fontSize: 16
                  }}>
                    {t('enter_device_id')}
                  </Text>
                  <Text style={{
                    color: pairingMethod === 'manual' ? 'black' : '#aaa',
                    fontSize: 14
                  }}>
                    {t('manual_entry_description')}
                  </Text>
                </View>
              </View>
            </Pressable>

            {pairingMethod === 'qr' && (
              <Pressable 
                onPress={handlePairDevice}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  backgroundColor: '#34c759',
                  alignItems: 'center'
                }}
              >
                <Text style={{ color: 'black', fontWeight: '700', fontSize: 16 }}>
                  {t('start_qr_scan')}
                </Text>
              </Pressable>
            )}

            {pairingMethod === 'manual' && (
              <View>
                <Text style={{ color: 'white', fontSize: 16, marginBottom: 8 }}>{t('enter_device_id')}:</Text>
                <TextInput
                  value={deviceId}
                  onChangeText={setDeviceId}
                  placeholder={t('device_id_placeholder')}
                  placeholderTextColor="#666"
                  style={{
                    backgroundColor: '#222',
                    color: 'white',
                    padding: 12,
                    borderRadius: 8,
                    fontSize: 16,
                    borderWidth: 1,
                    borderColor: '#444'
                  }}
                />
              </View>
            )}

            {deviceId && (
              <View style={{ marginTop: 16, padding: 12, backgroundColor: '#1a3d2e', borderRadius: 8 }}>
                <Text style={{ color: '#34c759', fontWeight: '600' }}>
                  {t('device_connected')}: {deviceId}
                </Text>
              </View>
            )}
          </View>
        );

      case 'permissions':
        return (
          <View>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '700', marginBottom: 8, textAlign: 'center' }}>
              {t('permissions_setup')}
            </Text>
            <Text style={{ color: '#aaa', marginBottom: 32, textAlign: 'center', fontSize: 16 }}>
              {t('permissions_description')}
            </Text>
            
            <PermissionCard 
              icon="🔔"
              title={t('notifications')}
              description={t('notifications_description')}
            />
            
            <PermissionCard 
              icon="📶"
              title={t('bluetooth')}
              description={t('bluetooth_description')}
            />
            
            <PermissionCard 
              icon="📷"
              title={t('camera')}
              description={t('camera_description')}
            />
            
            <PermissionCard 
              icon="🌐"
              title={t('internet')}
              description={t('internet_description')}
            />

            <Pressable 
              onPress={requestPermissions}
              style={{
                padding: 16,
                borderRadius: 12,
                backgroundColor: '#34c759',
                alignItems: 'center',
                marginTop: 16
              }}
            >
              <Text style={{ color: 'black', fontWeight: '700', fontSize: 16 }}>
                {t('grant_permissions')}
              </Text>
            </Pressable>
          </View>
        );

      case 'medication':
        return (
          <View>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '700', marginBottom: 8, textAlign: 'center' }}>
              {t('initial_medication_setup')}
            </Text>
            <Text style={{ color: '#aaa', marginBottom: 32, textAlign: 'center', fontSize: 16 }}>
              {t('add_first_medication')}
            </Text>
            
            <Text style={{ color: 'white', fontSize: 16, marginBottom: 8 }}>{t('medication_name')}:</Text>
            <TextInput
              value={medicationName}
              onChangeText={setMedicationName}
              placeholder={t('medication_name_placeholder')}
              placeholderTextColor="#666"
              style={{
                backgroundColor: '#222',
                color: 'white',
                padding: 12,
                borderRadius: 8,
                fontSize: 16,
                borderWidth: 1,
                borderColor: '#444',
                marginBottom: 16
              }}
            />

            <Text style={{ color: 'white', fontSize: 16, marginBottom: 12 }}>{t('compartment_selection')}:</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 24 }}>
              {[1, 2, 3, 4].map((compartment) => (
                <Pressable 
                  key={compartment}
                  onPress={() => setSelectedCompartment(compartment)}
                  style={{
                    flex: 1,
                    padding: 16,
                    borderRadius: 12,
                    backgroundColor: selectedCompartment === compartment ? '#34c759' : '#111',
                    borderWidth: 1,
                    borderColor: selectedCompartment === compartment ? '#34c759' : '#333',
                    alignItems: 'center'
                  }}
                >
                  <Text style={{
                    color: selectedCompartment === compartment ? 'black' : 'white',
                    fontWeight: '700',
                    fontSize: 16
                  }}>
                    {compartment}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={{ padding: 12, backgroundColor: '#222', borderRadius: 8 }}>
              <Text style={{ color: '#aaa', fontSize: 14, textAlign: 'center' }}>
                💡 You can add more medications and schedules later in Settings
              </Text>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: 'black' }} contentContainerStyle={{ padding: 20, paddingTop: 80 }}>
      <View style={{ alignItems: 'center', marginBottom: 40 }}>
        <Text style={{ fontSize: 40, marginBottom: 16 }}>💊</Text>
      </View>

      {renderStep()}

      <View style={{ flexDirection: 'row', marginTop: 32, gap: 12 }}>
        {step !== 'language' && (
          <Pressable 
            onPress={() => {
              if (step === 'role') setStep('language');
              else if (step === 'pairing') setStep('role');
              else if (step === 'permissions') setStep('pairing');
              else if (step === 'medication') setStep('permissions');
            }} 
            style={{
              flex: 1,
              padding: 18,
              borderRadius: 16,
              backgroundColor: '#222',
              borderWidth: 1,
              borderColor: '#444'
            }}
          >
            <Text style={{ color: '#aaa', textAlign: 'center', fontWeight: '600', fontSize: 16 }}>
              {t('back')}
            </Text>
          </Pressable>
        )}
        
        <Pressable 
          onPress={step === 'permissions' ? requestPermissions : handleNext} 
          disabled={!canProceed()} 
          style={{
            flex: step === 'language' ? 1 : 2,
            padding: 18,
            borderRadius: 16,
            backgroundColor: canProceed() ? '#34c759' : '#222'
          }}
        >
          <Text style={{
            color: canProceed() ? 'black' : '#666',
            textAlign: 'center',
            fontWeight: '800',
            fontSize: 16
          }}>
            {step === 'medication' ? t('done') : step === 'permissions' ? t('grant_permissions') : t('continue')}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
