
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { useAuth } from '../context/AuthContext';

type Props = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({
  eventId,
  eventTitle,
}: Props) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);

  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();

  useEffect(() => {
    askNotificationPermission();
  }, []);

  async function handleSend() {
    const trimmed = text.trim();

    if (!user || !trimmed || sending) return;

    setSending(true);
    setSendError(false);

    try {
      await sendMessage(eventId, trimmed);
      setText('');
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      {user ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            value={text}
            onChangeText={setText}
            maxLength={200}
          />

          <Pressable
            onPress={handleSend}
            disabled={!text.trim() || sending}
            style={({ pressed }) => [
              styles.button,
              (!text.trim() || sending) && styles.disabled,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable
          onPress={() => router.push('/login')}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.buttonText}>
            Sign in to chat
          </Text>
        </Pressable>
      )}

      {status === 'connecting' && (
        <Text style={styles.status}>Connecting</Text>
      )}

      {status === 'error' && (
        <Text style={styles.status}>Chat unavailable</Text>
      )}

      {status === 'live' && messages.length === 0 && (
        <Text style={styles.status}>No messages yet</Text>
      )}

      {sendError && (
        <Text style={styles.status}>Could not send message</Text>
      )}

      {[...messages].reverse().map((message) => (
        <View key={message.id} style={styles.message}>
          <Text>
            <Text style={styles.author}>
              {message.author}:{' '}
            </Text>
            {message.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#cbd5e1',
    paddingTop: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#2563eb',
    minHeight: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  disabled: {
    backgroundColor: '#94a3b8',
  },
  pressed: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  status: {
    color: '#64748b',
    marginBottom: 12,
  },
  message: {
    backgroundColor: '#f1f5f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  author: {
    fontWeight: 'bold',
  },
});
