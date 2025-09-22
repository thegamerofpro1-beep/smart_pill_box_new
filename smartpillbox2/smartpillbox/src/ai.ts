// OpenAI integration for patient AI assistant
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function getChatResponse(userMessage: string, medicationContext?: any): Promise<string> {
  try {
    // Use secure contextual AI responses
    // Note: In production, implement a secure server endpoint for OpenAI integration
    return await getOpenAIResponse(userMessage, medicationContext);
  } catch (error) {
    console.error('Error getting AI response:', error);
    // Fallback to simple response
    return "I'm sorry, I'm having trouble responding right now. Please try again or contact your healthcare provider for immediate assistance.";
  }
}

async function getOpenAIResponse(userMessage: string, medicationContext?: any): Promise<string> {
  try {
    // Note: In a production environment, this should call a secure server endpoint
    // that handles the OpenAI API key server-side to avoid exposing it to clients.
    // For demo purposes in Replit, we'll use enhanced local responses with context.
    
    console.log('AI request:', userMessage);
    const medicationInfo = formatMedicationContext(medicationContext);
    
    // Enhanced local response that considers medication context
    return getContextualResponse(userMessage.toLowerCase(), medicationContext);
  } catch (error) {
    console.error('AI response error:', error);
    throw error;
  }
}

function getContextualResponse(input: string, medicationContext?: any): string {
  const medications = medicationContext ? Object.values(medicationContext).join(', ') : 'your medications';
  
  if (input.includes('medication') || input.includes('pill') || input.includes('medicine')) {
    return `I can help with questions about ${medications}! Remember to take your medications exactly as prescribed. If you have concerns about side effects or interactions, please consult your healthcare provider.`;
  }
  
  if (input.includes('time') || input.includes('when') || input.includes('schedule')) {
    return `You can check your schedule for ${medications} in the Schedules tab. Consistency is key - try to take them at the same time each day for best results.`;
  }
  
  if (input.includes('side effect') || input.includes('reaction') || input.includes('feel')) {
    return 'If you\'re experiencing concerning side effects, please contact your healthcare provider immediately. Common side effects often improve as your body adjusts, but it\'s important to discuss them with your doctor.';
  }
  
  if (input.includes('forgot') || input.includes('missed') || input.includes('skip')) {
    return 'If you missed a dose, take it as soon as you remember unless it\'s almost time for your next dose. Never double up on doses. Consider setting phone alarms to help prevent missed doses.';
  }
  
  if (input.includes('help') || input.includes('?') || input.includes('what')) {
    return `I\'m here to help with guidance about ${medications} and general medication management. I can provide reminders, answer general questions, and offer support. What would you like to know?`;
  }
  
  return 'I understand you have questions about your health and medications. While I can provide general guidance, please consult with your healthcare provider for specific medical advice tailored to your situation.';
}

function getEnhancedResponse(input: string, context?: any): string {
  const responses = {
    medication: [
      "I can help with medication questions! Remember to take your medications exactly as prescribed by your healthcare provider.",
      "For specific medication concerns, it's always best to consult with your doctor or pharmacist.",
      "Make sure to take your medications at the same time each day for best results."
    ],
    
    schedule: [
      "You can check your medication schedule in the Schedules tab. Consistency is key for medication effectiveness!",
      "Try setting phone alarms to help remember medication times.",
      "Taking medications at regular intervals helps maintain steady levels in your system."
    ],
    
    sideEffects: [
      "If you're experiencing concerning side effects, please contact your healthcare provider immediately.",
      "Common side effects often improve as your body adjusts, but always discuss them with your doctor.",
      "Keep a log of any side effects to share with your healthcare team."
    ],
    
    missed: [
      "If you missed a dose, take it as soon as you remember unless it's almost time for your next dose.",
      "Never double up on doses without consulting your healthcare provider first.",
      "Consider using a pill organizer to help prevent missed doses."
    ],
    
    general: [
      "I'm here to provide general medication guidance. For specific medical advice, please consult your healthcare provider.",
      "Remember to store your medications properly - usually in a cool, dry place away from children.",
      "Always inform your doctors about all medications you're taking, including over-the-counter drugs."
    ]
  };

  // Determine response category
  let category = 'general';
  if (input.includes('medication') || input.includes('pill') || input.includes('medicine')) {
    category = 'medication';
  } else if (input.includes('time') || input.includes('when') || input.includes('schedule')) {
    category = 'schedule';
  } else if (input.includes('side effect') || input.includes('reaction') || input.includes('feel')) {
    category = 'sideEffects';
  } else if (input.includes('forgot') || input.includes('missed') || input.includes('skip')) {
    category = 'missed';
  }

  // Get random response from category
  const categoryResponses = responses[category as keyof typeof responses];
  return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
}

export function formatMedicationContext(medications: any): string {
  if (!medications || Object.keys(medications).length === 0) {
    return "No current medications configured.";
  }
  
  return Object.entries(medications)
    .map(([comp, name]) => `Compartment ${comp}: ${name}`)
    .join(', ');
}