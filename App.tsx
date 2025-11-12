import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import * as VoiceToText from '@ascendtis/react-native-voice-to-text';

export default function App() {
  const [text, setText] = useState('');

  // Request microphone permission
  const requestMicrophonePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Microphone Permission',
            message:
              'This app needs access to your microphone to recognize speech.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Microphone permission granted');
          return true;
        } else {
          Alert.alert(
            'Permission Denied',
            'Microphone access is required for voice recognition.',
          );
          return false;
        }
      } catch (err) {
        console.warn(err);
        return false;
      }
    } else {
      // iOS handles this automatically
      return true;
    }
  };

  const start = async () => {
    const hasPermission = await requestMicrophonePermission();
    if (!hasPermission) return;

    try {
      const result = await VoiceToText.startListening();
      setText(result || '');
    } catch (err) {
      console.error('Error starting voice recognition:', err);
    }
  };

  const stop = async () => {
    try {
      await VoiceToText.stopListening();
    } catch (err) {
      console.error('Error stopping voice recognition:', err);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ marginBottom: 20, fontSize: 18 }}>
        {text || 'Say something...'}
      </Text>
      <Button title="Start" onPress={start} />
      <View style={{ height: 10 }} />
      <Button title="Stop" onPress={stop} />
    </View>
  );
}
