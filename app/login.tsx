
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { FirebaseError } from 'firebase/app';
import {
  signIn,
  signUp,
  authErrorMessage,
} from '../src/lib/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(action: typeof signIn) {
    setError('');
    setBusy(true);

    try {
      await action(email, password);

      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/account');
      }
    } catch (e) {
      setError(
        authErrorMessage(
          e instanceof FirebaseError ? e.code : ''
        )
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Welcome</Text>

        <Text style={styles.subtitle}>
          Sign in to your account
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          autoCorrect={false}
          editable={!busy}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          editable={!busy}
        />

        {error !== '' && (
          <Text style={styles.error}>{error}</Text>
        )}

        <Pressable
          disabled={busy}
          onPress={() => submit(signIn)}
          style={({ pressed }) => [
            styles.button,
            (pressed || busy) && styles.pressed,
          ]}
        >
          <Text style={styles.buttonText}>Sign in</Text>
        </Pressable>

        <Pressable
          disabled={busy}
          onPress={() => submit(signUp)}
          style={({ pressed }) => [
            styles.secondaryButton,
            (pressed || busy) && styles.pressed,
          ]}
        >
          <Text style={styles.secondaryText}>
            Create account
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    padding: 14,
    minHeight: 50,
    fontSize: 16,
    marginBottom: 16,
    color: '#1e293b',
  },
  error: {
    color: '#dc2626',
    fontSize: 14,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    minHeight: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#2563eb',
    minHeight: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.6,
  },
});
