import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { getChatResponse } from '../ai';
import { getMedicationNames } from '../storage';
export default function AIChat() {
  const [messages, setMessages] = useState<Array<{id: string, text: string, isUser: boolean, timestamp: Date}>>([
    {
      id: '1',
      text: "Hello! I'm your medication assistant. I can help answer questions about your medications, remind you about schedules, and provide general health guidance. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Auto scroll to bottom when new messages are added
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Get medication context for better responses
      const medicationNames = await getMedicationNames();
      const response = await getChatResponse(inputText, medicationNames);
      
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: response,
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);

    } catch (error) {
      Alert.alert('Error', 'Failed to get response. Please try again.');
      setIsLoading(false);
    }
  };


  const MessageBubble = ({ message }: { message: any }) => (
    <View style={{
      alignSelf: message.isUser ? 'flex-end' : 'flex-start',
      backgroundColor: message.isUser ? '#34c759' : '#111',
      padding: 12,
      borderRadius: 16,
      marginVertical: 4,
      maxWidth: '80%',
    }}>
      <Text style={{
        color: message.isUser ? 'black' : 'white',
        fontSize: 16,
      }}>
        {message.text}
      </Text>
      <Text style={{
        color: message.isUser ? '#333' : '#666',
        fontSize: 10,
        marginTop: 4,
      }}>
        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'black' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={{ color: 'white', fontSize: 20, fontWeight: '700', marginBottom: 12 }}>
          AI Assistant
        </Text>
        
        <ScrollView
          ref={scrollViewRef}
          style={{ flex: 1, marginBottom: 16 }}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          
          {isLoading && (
            <View style={{
              alignSelf: 'flex-start',
              backgroundColor: '#111',
              padding: 12,
              borderRadius: 16,
              marginVertical: 4,
            }}>
              <Text style={{ color: '#666' }}>AI is typing...</Text>
            </View>
          )}
        </ScrollView>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#111',
          borderRadius: 24,
          paddingHorizontal: 16,
          paddingVertical: 8,
        }}>
          <TextInput
            style={{
              flex: 1,
              color: 'white',
              fontSize: 16,
              paddingVertical: 8,
            }}
            placeholder="Ask about your medications..."
            placeholderTextColor="#666"
            value={inputText}
            onChangeText={setInputText}
            multiline
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <Pressable
            onPress={sendMessage}
            disabled={!inputText.trim() || isLoading}
            style={{
              backgroundColor: inputText.trim() ? '#34c759' : '#333',
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 16,
              marginLeft: 8,
            }}
          >
            <Text style={{
              color: inputText.trim() ? 'black' : '#666',
              fontWeight: '600',
            }}>
              Send
            </Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}