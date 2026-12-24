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
        onPress={() => router.push('/login')}
      >
        <Text style={styles.buttonText}>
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
    marginTop: 30,
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#000',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});