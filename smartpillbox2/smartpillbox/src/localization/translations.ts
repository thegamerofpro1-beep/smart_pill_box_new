export type Language = 'en' | 'zh' | 'ms';

export type TranslationKey = 
  // Common
  | 'app_name'
  | 'loading'
  | 'error'
  | 'success'
  | 'save'
  | 'cancel'
  | 'continue'
  | 'back'
  | 'next'
  | 'done'
  | 'settings'
  | 'logout'
  
  // Onboarding
  | 'choose_role'
  | 'choose_role_description'
  | 'patient_role'
  | 'patient_role_description'
  | 'caregiver_role'
  | 'caregiver_role_description'
  | 'language_selection'
  | 'device_pairing'
  | 'device_pairing_description'
  | 'permissions_setup'
  | 'permissions_description'
  | 'medication_setup'
  | 'medication_setup_description'
  | 'device_paired_successfully'
  | 'scan_qr_code'
  | 'enter_device_id'
  | 'start_qr_scan'
  | 'device_connected'
  | 'grant_permissions'
  | 'initial_medication_setup'
  | 'add_first_medication'
  | 'medication_name_placeholder'
  | 'compartment_selection'
  | 'choose_language_description'
  | 'qr_scan_description'
  | 'manual_entry_description'
  | 'bluetooth'
  | 'bluetooth_description'
  | 'camera'
  | 'camera_description'
  | 'internet'
  | 'internet_description'
  | 'device_id_placeholder'
  | 'notifications_description'
  
  // Dashboard
  | 'dashboard'
  | 'today_medications'
  | 'temperature'
  | 'humidity'
  | 'camera_feed'
  | 'device_status'
  | 'online'
  | 'offline'
  | 'demo_mode'
  | 'camera_offline'
  | 'pull_to_refresh'
  
  // AI Health Guardian
  | 'ai_health_guardian'
  | 'overall_safety_score'
  | 'health_insights'
  | 'medication_score'
  | 'environment_score'
  | 'compliance_score'
  | 'excellent'
  | 'good'
  | 'needs_attention'
  
  // Medications
  | 'schedules'
  | 'medication_history'
  | 'ai_assistant'
  | 'compartment'
  | 'medication_name'
  | 'scheduled_time'
  | 'taken'
  | 'missed'
  | 'mark_taken'
  | 'adherence_rate'
  | 'doses_taken'
  | 'today_schedule'
  | 'recent_history'
  | 'expiry_date'
  | 'next_dose_in'
  
  // Notifications
  | 'medication_reminder'
  | 'time_to_take'
  | 'missed_dose'
  | 'environment_alert'
  | 'high_temperature'
  | 'high_humidity'
  
  // Settings
  | 'current_role'
  | 'language'
  | 'notifications'
  | 'privacy'
  | 'device_management'
  | 'ai_features'
  | 'data_export'
  | 'backup_restore'
  | 'switch_to_patient'
  | 'switch_to_caregiver'
  | 'reset_onboarding'
  
  // AI Chat
  | 'ai_chat_welcome'
  | 'ask_about_medications'
  | 'ai_typing'
  | 'send'
  
  // Time/Date
  | 'today'
  | 'yesterday'
  | 'this_week'
  | 'last_week'
  | 'morning'
  | 'afternoon'
  | 'evening'
  | 'night';

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en: {
    // Common
    app_name: 'Smart Pill Box',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    save: 'Save',
    cancel: 'Cancel',
    continue: 'Continue',
    back: 'Back',
    next: 'Next',
    done: 'Done',
    settings: 'Settings',
    logout: 'Logout',
    
    // Onboarding
    choose_role: 'Choose your role to personalize your experience',
    choose_role_description: 'Select whether you are taking medications yourself or helping someone else',
    patient_role: 'I am a Patient',
    patient_role_description: 'Take medications, get AI assistance, and track your health',
    caregiver_role: 'I am a Caregiver',
    caregiver_role_description: 'Manage schedules, monitor adherence, and view detailed reports',
    language_selection: 'Choose Your Language',
    device_pairing: 'Device Pairing',
    device_pairing_description: 'Connect your smart pill box via QR code or product number',
    permissions_setup: 'Permissions Setup',
    permissions_description: 'Allow notifications, Bluetooth, and camera access for full functionality',
    medication_setup: 'Quick Medication Setup',
    medication_setup_description: 'Add your first medications to get started',
    device_paired_successfully: 'Device paired successfully!',
    scan_qr_code: 'Scan QR Code',
    enter_device_id: 'Enter Device ID', 
    start_qr_scan: '📷 Start QR Scan',
    device_connected: '✅ Device connected',
    grant_permissions: 'Grant Permissions',
    initial_medication_setup: 'Initial Medication Setup',
    add_first_medication: 'Add your first medication (optional)',
    medication_name_placeholder: 'e.g., Aspirin, Vitamin D',
    compartment_selection: 'Compartment',
    choose_language_description: 'Select your preferred language',
    qr_scan_description: 'Use your device camera to scan the QR code on your pill box',
    manual_entry_description: 'Manually enter the device ID from your pill box',
    bluetooth: 'Bluetooth',
    bluetooth_description: 'Connect to your smart pill box device',
    camera: 'Camera', 
    camera_description: 'Monitor pill box status and QR code scanning',
    internet: 'Internet',
    internet_description: 'Sync data and access AI health insights',
    device_id_placeholder: 'Enter device ID (e.g., SPB-ABC123)',
    notifications_description: 'Receive medication reminders and health alerts',
    
    // Dashboard
    dashboard: 'Dashboard',
    today_medications: "Today's Medications",
    temperature: 'Temperature',
    humidity: 'Humidity',
    camera_feed: 'Camera Feed',
    device_status: 'Device Status',
    online: 'Online',
    offline: 'Offline',
    demo_mode: 'Offline (Demo Mode)',
    camera_offline: 'Camera offline',
    pull_to_refresh: 'Pull to refresh',
    
    // AI Health Guardian
    ai_health_guardian: 'AI Health Guardian',
    overall_safety_score: 'Overall Safety Score',
    health_insights: 'Health Insights',
    medication_score: 'Medication',
    environment_score: 'Environment',
    compliance_score: 'Compliance',
    excellent: 'Excellent',
    good: 'Good',
    needs_attention: 'Needs Attention',
    
    // Medications
    schedules: 'Schedules',
    medication_history: 'Medication History',
    ai_assistant: 'AI Assistant',
    compartment: 'Compartment',
    medication_name: 'Medication name',
    scheduled_time: 'Scheduled Time',
    taken: 'TAKEN',
    missed: 'MISSED',
    mark_taken: 'Mark Taken',
    adherence_rate: 'Adherence Rate',
    doses_taken: 'doses taken',
    today_schedule: "Today's Schedule",
    recent_history: 'Recent History',
    expiry_date: 'Expiry Date',
    next_dose_in: 'Next dose in',
    
    // Notifications
    medication_reminder: 'Medication Reminder',
    time_to_take: 'Time to take your medication',
    missed_dose: 'Missed Dose Alert',
    environment_alert: 'Environment Alert',
    high_temperature: 'High temperature detected',
    high_humidity: 'High humidity detected',
    
    // Settings
    current_role: 'Current Role',
    language: 'Language',
    notifications: 'Notifications',
    privacy: 'Privacy',
    device_management: 'Device Management',
    ai_features: 'AI Features',
    data_export: 'Data Export',
    backup_restore: 'Backup & Restore',
    switch_to_patient: 'Switch to Patient View',
    switch_to_caregiver: 'Switch to Caregiver View',
    reset_onboarding: 'Reset onboarding',
    
    // AI Chat
    ai_chat_welcome: "Hello! I'm your medication assistant. I can help answer questions about your medications, remind you about schedules, and provide general health guidance. How can I help you today?",
    ask_about_medications: 'Ask about your medications...',
    ai_typing: 'AI is typing...',
    send: 'Send',
    
    // Time/Date
    today: 'Today',
    yesterday: 'Yesterday',
    this_week: 'This Week',
    last_week: 'Last Week',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    night: 'Night'
  },
  
  zh: {
    // Common
    app_name: '智能药盒',
    loading: '加载中...',
    error: '错误',
    success: '成功',
    save: '保存',
    cancel: '取消',
    continue: '继续',
    back: '返回',
    next: '下一步',
    done: '完成',
    settings: '设置',
    logout: '退出',
    
    // Onboarding
    choose_role: '选择您的角色以个性化您的体验',
    choose_role_description: '选择您是自己服药还是帮助他人服药',
    patient_role: '我是患者',
    patient_role_description: '服用药物，获得AI辅助，跟踪您的健康状况',
    caregiver_role: '我是护理者',
    caregiver_role_description: '管理时间表，监控依从性，查看详细报告',
    language_selection: '选择您的语言',
    device_pairing: '设备配对',
    device_pairing_description: '通过二维码或产品编号连接您的智能药盒',
    permissions_setup: '权限设置',
    permissions_description: '允许通知、蓝牙和相机访问以获得完整功能',
    medication_setup: '快速药物设置',
    medication_setup_description: '添加您的第一批药物开始使用',
    device_paired_successfully: '设备配对成功！',
    scan_qr_code: '扫描二维码',
    enter_device_id: '输入设备ID',
    start_qr_scan: '📷 开始扫描二维码',
    device_connected: '✅ 设备已连接',
    grant_permissions: '授予权限',
    initial_medication_setup: '初始药物设置',
    add_first_medication: '添加您的第一个药物（可选）',
    medication_name_placeholder: '例如：阿司匹林、维生素D',
    compartment_selection: '隔间',
    choose_language_description: '选择您的首选语言',
    qr_scan_description: '使用设备摄像头扫描药盒上的二维码',
    manual_entry_description: '手动输入药盒的设备ID',
    bluetooth: '蓝牙',
    bluetooth_description: '连接到您的智能药盒设备',
    camera: '摄像头',
    camera_description: '监控药盒状态和二维码扫描',
    internet: '互联网',
    internet_description: '同步数据并访问AI健康洞察',
    device_id_placeholder: '输入设备ID (例如: SPB-ABC123)',
    notifications_description: '接收药物提醒和健康警报',
    
    // Dashboard
    dashboard: '仪表板',
    today_medications: '今日药物',
    temperature: '温度',
    humidity: '湿度',
    camera_feed: '摄像头',
    device_status: '设备状态',
    online: '在线',
    offline: '离线',
    demo_mode: '离线（演示模式）',
    camera_offline: '摄像头离线',
    pull_to_refresh: '下拉刷新',
    
    // AI Health Guardian
    ai_health_guardian: 'AI健康守护',
    overall_safety_score: '整体安全评分',
    health_insights: '健康洞察',
    medication_score: '药物',
    environment_score: '环境',
    compliance_score: '依从性',
    excellent: '优秀',
    good: '良好',
    needs_attention: '需要注意',
    
    // Medications
    schedules: '时间表',
    medication_history: '药物历史',
    ai_assistant: 'AI助手',
    compartment: '隔间',
    medication_name: '药物名称',
    scheduled_time: '预定时间',
    taken: '已服用',
    missed: '错过',
    mark_taken: '标记已服用',
    adherence_rate: '依从率',
    doses_taken: '剂次已服用',
    today_schedule: '今日时间表',
    recent_history: '最近历史',
    expiry_date: '到期日期',
    next_dose_in: '下次服药时间',
    
    // Notifications
    medication_reminder: '药物提醒',
    time_to_take: '该服药了',
    missed_dose: '漏服警报',
    environment_alert: '环境警报',
    high_temperature: '检测到高温',
    high_humidity: '检测到高湿度',
    
    // Settings
    current_role: '当前角色',
    language: '语言',
    notifications: '通知',
    privacy: '隐私',
    device_management: '设备管理',
    ai_features: 'AI功能',
    data_export: '数据导出',
    backup_restore: '备份和恢复',
    switch_to_patient: '切换到患者视图',
    switch_to_caregiver: '切换到护理者视图',
    reset_onboarding: '重置引导',
    
    // AI Chat
    ai_chat_welcome: '您好！我是您的药物助手。我可以帮助回答有关您药物的问题，提醒您的时间表，并提供一般健康指导。今天我可以为您做些什么？',
    ask_about_medications: '询问您的药物...',
    ai_typing: 'AI正在输入...',
    send: '发送',
    
    // Time/Date
    today: '今天',
    yesterday: '昨天',
    this_week: '本周',
    last_week: '上周',
    morning: '上午',
    afternoon: '下午',
    evening: '晚上',
    night: '夜间'
  },
  
  ms: {
    // Common
    app_name: 'Kotak Pil Pintar',
    loading: 'Memuat...',
    error: 'Ralat',
    success: 'Berjaya',
    save: 'Simpan',
    cancel: 'Batal',
    continue: 'Teruskan',
    back: 'Kembali',
    next: 'Seterusnya',
    done: 'Selesai',
    settings: 'Tetapan',
    logout: 'Log Keluar',
    
    // Onboarding
    choose_role: 'Pilih peranan anda untuk personalisasi pengalaman',
    choose_role_description: 'Pilih sama ada anda mengambil ubat sendiri atau membantu orang lain',
    patient_role: 'Saya adalah Pesakit',
    patient_role_description: 'Ambil ubat, dapatkan bantuan AI, dan jejaki kesihatan anda',
    caregiver_role: 'Saya adalah Penjaga',
    caregiver_role_description: 'Urus jadual, pantau kepatuhan, dan lihat laporan terperinci',
    language_selection: 'Pilih Bahasa Anda',
    device_pairing: 'Pasangan Peranti',
    device_pairing_description: 'Sambungkan kotak pil pintar anda melalui kod QR atau nombor produk',
    permissions_setup: 'Persediaan Kebenaran',
    permissions_description: 'Benarkan pemberitahuan, Bluetooth, dan akses kamera untuk fungsi penuh',
    medication_setup: 'Persediaan Ubat Pantas',
    medication_setup_description: 'Tambah ubat pertama anda untuk bermula',
    device_paired_successfully: 'Peranti berjaya dipasangkan!',
    scan_qr_code: 'Imbas Kod QR',
    enter_device_id: 'Masukkan ID Peranti',
    start_qr_scan: '📷 Mula Imbas QR',
    device_connected: '✅ Peranti disambungkan',
    grant_permissions: 'Berikan Kebenaran',
    initial_medication_setup: 'Persediaan Ubat Awal',
    add_first_medication: 'Tambah ubat pertama anda (pilihan)',
    medication_name_placeholder: 'cth: Aspirin, Vitamin D',
    compartment_selection: 'Petak',
    choose_language_description: 'Pilih bahasa pilihan anda',
    qr_scan_description: 'Gunakan kamera peranti untuk mengimbas kod QR pada kotak pil anda',
    manual_entry_description: 'Masukkan ID peranti secara manual dari kotak pil anda',
    bluetooth: 'Bluetooth',
    bluetooth_description: 'Sambung ke peranti kotak pil pintar anda',
    camera: 'Kamera',
    camera_description: 'Pantau status kotak pil dan imbasan kod QR',
    internet: 'Internet',
    internet_description: 'Segerakkan data dan akses wawasan kesihatan AI',
    device_id_placeholder: 'Masukkan ID peranti (cth: SPB-ABC123)',
    notifications_description: 'Terima peringatan ubat dan amaran kesihatan',
    
    // Dashboard
    dashboard: 'Papan Pemuka',
    today_medications: 'Ubat Hari Ini',
    temperature: 'Suhu',
    humidity: 'Kelembapan',
    camera_feed: 'Suapan Kamera',
    device_status: 'Status Peranti',
    online: 'Dalam Talian',
    offline: 'Luar Talian',
    demo_mode: 'Luar Talian (Mod Demo)',
    camera_offline: 'Kamera luar talian',
    pull_to_refresh: 'Tarik untuk muat semula',
    
    // AI Health Guardian
    ai_health_guardian: 'Penjaga Kesihatan AI',
    overall_safety_score: 'Skor Keselamatan Keseluruhan',
    health_insights: 'Wawasan Kesihatan',
    medication_score: 'Ubat',
    environment_score: 'Persekitaran',
    compliance_score: 'Kepatuhan',
    excellent: 'Cemerlang',
    good: 'Baik',
    needs_attention: 'Perlu Perhatian',
    
    // Medications
    schedules: 'Jadual',
    medication_history: 'Sejarah Ubat',
    ai_assistant: 'Pembantu AI',
    compartment: 'Petak',
    medication_name: 'Nama ubat',
    scheduled_time: 'Masa Dijadualkan',
    taken: 'DIAMBIL',
    missed: 'TERLEPAS',
    mark_taken: 'Tandakan Diambil',
    adherence_rate: 'Kadar Kepatuhan',
    doses_taken: 'dos diambil',
    today_schedule: 'Jadual Hari Ini',
    recent_history: 'Sejarah Terkini',
    expiry_date: 'Tarikh Luput',
    next_dose_in: 'Dos seterusnya dalam',
    
    // Notifications
    medication_reminder: 'Peringatan Ubat',
    time_to_take: 'Masa untuk mengambil ubat anda',
    missed_dose: 'Amaran Dos Terlepas',
    environment_alert: 'Amaran Persekitaran',
    high_temperature: 'Suhu tinggi dikesan',
    high_humidity: 'Kelembapan tinggi dikesan',
    
    // Settings
    current_role: 'Peranan Semasa',
    language: 'Bahasa',
    notifications: 'Pemberitahuan',
    privacy: 'Privasi',
    device_management: 'Pengurusan Peranti',
    ai_features: 'Ciri AI',
    data_export: 'Eksport Data',
    backup_restore: 'Sandaran & Pulihkan',
    switch_to_patient: 'Tukar ke Paparan Pesakit',
    switch_to_caregiver: 'Tukar ke Paparan Penjaga',
    reset_onboarding: 'Set semula panduan',
    
    // AI Chat
    ai_chat_welcome: 'Helo! Saya adalah pembantu ubat anda. Saya boleh membantu menjawab soalan tentang ubat anda, mengingatkan tentang jadual, dan memberikan panduan kesihatan am. Bagaimana saya boleh membantu anda hari ini?',
    ask_about_medications: 'Tanya tentang ubat anda...',
    ai_typing: 'AI sedang menaip...',
    send: 'Hantar',
    
    // Time/Date
    today: 'Hari Ini',
    yesterday: 'Semalam',
    this_week: 'Minggu Ini',
    last_week: 'Minggu Lepas',
    morning: 'Pagi',
    afternoon: 'Petang',
    evening: 'Malam',
    night: 'Malam'
  }
};