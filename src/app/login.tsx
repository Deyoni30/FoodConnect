
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { api } from '../services/api';
import { saveSession } from '../services/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    console.log(
      'Tentative de connexion :',
      email
    );

    const response = await api('auth.login', {
      email,
      password,
    });

    console.log(
      'Réponse API :',
      response
    );

    if (response.success) {
      console.log(
        'Connexion réussie'
      );

      const {
        access_token,
        refresh_token,
      } = response.data;

      await saveSession(
        access_token,
        refresh_token
      );

      console.log(
        'Session enregistrée'
      );

      router.push('/home');
    } else {
      console.log(
        'Erreur :',
        response.message
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Connexion
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>
          Se connecter
        </Text>
      </Pressable>

      <Pressable
        onPress={() =>
          router.push({
            pathname: '/verify',
            params: { email },
          })
        }
      >
        <Text style={styles.verifyText}>
          Vérifier mon compte
        </Text>
      </Pressable>

      <Pressable
        onPress={() =>
          router.push('/register')
        }
      >
        <Text style={styles.registerText}>
          Créer un compte
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  verifyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
});
