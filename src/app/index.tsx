import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>FoodConnect</Text>

      <Text style={styles.subtitle}>
        Commandez vos plats préférés
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/home')}
      >
        <Text style={styles.buttonText}>
          Voir les restaurants
        </Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/cart')}
      >
        <Text style={styles.buttonText}>
          Voir mon panier
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.push('/login')}
      >
        <Text style={styles.loginText}>
          Se connecter
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 18,
    marginTop: 10,
  },

  button: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#000',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
  },

  loginText: {
    marginTop: 20,
    fontSize: 16,
  },
});