import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { api } from '../../services/api';

type Restaurant = {
  id: number;
  name: string;
  address?: string;
  description?: string | null;
  hours?: string;
  phone?: string;
  image_url?: string | null;
  is_open?: boolean;
  status?: string;
};

type MenuItem = {
  id: number;
  restaurant_id: number;
  category_id: number;
  name: string;
  description?: string | null;
  price: number;
  image_url?: string | null;
  available: boolean;
  options?: {
    id: number;
    name: string;
    price: number;
  }[];
};

export default function RestaurantDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [restaurant, setRestaurant] =
    useState<Restaurant | null>(null);

  const [menu, setMenu] = useState<MenuItem[]>([]);

  const [loading, setLoading] = useState(true);

  const loadRestaurant = async () => {
    console.log('Chargement du restaurant :', id);

    const response = await api('restaurant.detail', {
      restaurant_id: Number(id),
    });

    console.log(
      'Réponse restaurant détail :',
      response
    );

    if (response.success) {
      setRestaurant(response.data);
    } else {
      console.log(
        'Erreur restaurant :',
        response.message
      );
    }
  };

  const loadMenu = async () => {
    console.log('Chargement du menu :', id);

    const response = await api('restaurant.menu', {
      restaurant_id: Number(id),
    });

    console.log(
      'Réponse menu :',
      response
    );

    if (response.success) {
      setMenu(response.data || []);
    } else {
      console.log(
        'Erreur menu :',
        response.message
      );
    }
  };

  const loadData = async () => {
    setLoading(true);

    await loadRestaurant();
    await loadMenu();

    setLoading(false);
  };

  useEffect(() => {
    if (id) {
      loadData();
    }
  }, [id]);

  const addToCart = async (item: MenuItem) => {
    console.log(
      'Ajout au panier :',
      item.name
    );

    const response = await api('cart.add', {
      item_id: item.id,
      quantity: 1,
    });

    console.log(
      'Réponse ajout panier :',
      response
    );

    if (response.success) {
      console.log(
        'Plat ajouté au panier'
      );

      router.push('/cart');
    } else {
      console.log(
        'Erreur ajout panier :',
        response.message
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  if (!restaurant) {
    return (
      <View style={styles.container}>
        <Text>
          Restaurant introuvable.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {restaurant.name}
      </Text>

      <Text style={styles.info}>
        Adresse :{' '}
        {restaurant.address ||
          'Non renseignée'}
      </Text>

      <Text style={styles.info}>
        Téléphone :{' '}
        {restaurant.phone ||
          'Non renseigné'}
      </Text>

      <Text style={styles.info}>
        Horaires :{' '}
        {restaurant.hours ||
          'Non renseignés'}
      </Text>

      <Text style={styles.info}>
        {restaurant.description ||
          'Aucune description'}
      </Text>

      <Text style={styles.status}>
        {restaurant.is_open
          ? 'Ouvert'
          : 'Fermé'}
      </Text>

      <Text style={styles.menuTitle}>
        Menu
      </Text>

      <FlatList
        data={menu}
        keyExtractor={(item) =>
          String(item.id)
        }
        renderItem={({ item }) => (
          <View style={styles.menuCard}>
            <Text style={styles.itemName}>
              {item.name}
            </Text>

            {item.description && (
              <Text
                style={
                  styles.itemDescription
                }
              >
                {item.description}
              </Text>
            )}

            <Text style={styles.price}>
              {item.price} FCFA
            </Text>

            <Text
              style={
                styles.availability
              }
            >
              {item.available
                ? 'Disponible'
                : 'Indisponible'}
            </Text>

            {item.available && (
              <Pressable
                style={styles.addButton}
                onPress={() =>
                  addToCart(item)
                }
              >
                <Text
                  style={
                    styles.addButtonText
                  }
                >
                  Ajouter au panier
                </Text>
              </Pressable>
            )}
          </View>
        )}
        ListEmptyComponent={
          <Text>
            Aucun plat disponible.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  info: {
    fontSize: 17,
    marginBottom: 15,
  },

  status: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  menuTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  menuCard: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 12,
  },

  itemName: {
    fontSize: 19,
    fontWeight: 'bold',
  },

  itemDescription: {
    fontSize: 15,
    marginTop: 6,
  },

  price: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 10,
  },

  availability: {
    marginTop: 6,
  },

  addButton: {
    marginTop: 12,
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});