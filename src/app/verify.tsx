import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { api } from '../services/api';

export default function VerifyScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();

  const [code, setCode] = useState('');

  const handleVerify = async () => {
    if (!code) {
      console.log('Veuillez entrer le code');
      return;
    }

    console.log('Vérification de :', email);

    const response = await api('auth.verify_email', {
      email,
      code,
    });

    console.log('Réponse API :', response);

    if (response.success) {
      console.log('Email vérifié');

      router.push('/login');
    } else {
      console.log('Erreur :', response.message);
    }
  };

  const handleResend = async () => {
    console.log('Renvoi du code pour :', email);

    const response = await api('auth.resend_code', {
      email,
    });

    console.log('Réponse renvoi :', response);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vérification</Text>

      <Text style={styles.info}>
        Un code de vérification a été envoyé à :
      </Text>

      <Text style={styles.email}>{email}</Text>

      <TextInput
        style={styles.input}
        placeholder="Code de vérification"
        keyboardType="number-pad"
        value={code}
        onChangeText={setCode}
      />

      <Pressable
        style={styles.button}
        onPress={handleVerify}
      >
        <Text style={styles.buttonText}>
          Vérifier
        </Text>
      </Pressable>

      <Pressable onPress={handleResend}>
        <Text style={styles.resendText}>
          Renvoyer le code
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
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  info: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 8,
  },
  email: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 18,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resendText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
});