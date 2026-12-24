import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { api } from '../services/api';

type Restaurant = {
  id: number;
  name: string;
};

export default function HomeScreen() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  const loadRestaurants = async () => {
    console.log('Chargement des restaurants...');

    const response = await api('restaurant.list');

    console.log('Réponse restaurants :', response);

    if (response.success) {
      setRestaurants(response.data || []);
    } else {
      console.log('Erreur :', response.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FoodConnect</Text>

      <Text style={styles.subtitle}>
        Restaurants disponibles
      </Text>

      {loading ? (
        <Text>Chargement...</Text>
      ) : (
        <FlatList
          data={restaurants}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/restaurant/${item.id}`)}
            >
              <Text style={styles.restaurantName}>
                {item.name}
              </Text>
            </Pressable>
          )}
          ListEmptyComponent={
            <Text>Aucun restaurant trouvé.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 40,
  },
  subtitle: {
    fontSize: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 15,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});