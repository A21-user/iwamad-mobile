
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    setMinutes(null);

    if (user) {
      user.getIdToken()
        .then((token) => {
          const payload = decodeTokenPayload(token);

          if (active) {
            setMinutes(
              Math.round(
                (payload.exp * 1000 - Date.now()) / 60000
              )
            );
          }
        })
        .catch(() => {
          if (active) setMinutes(null);
        });
    }

    return () => {
      active = false;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Account</Text>

        <Text style={styles.email}>
          Signed in as {user.email}
        </Text>

        {minutes !== null && (
          <Text style={styles.token}>
            Token expires in {minutes} min
          </Text>
        )}
      </View>

      <Pressable
        onPress={() => signOutUser()}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  email: {
    fontSize: 16,
    color: '#475569',
  },
  token: {
    fontSize: 15,
    color: '#16a34a',
    marginTop: 12,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#dc2626',
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.6,
  },
});
