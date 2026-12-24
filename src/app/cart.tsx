
import { useEffect, useState } from 'react';
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { api } from '../services/api';

type CartItem = {
  id: number;
  item_id: number;
  name: string;
  quantity: number;
  unit_price: number;
  options?: {
    id: number;
    name: string;
    price: number;
  }[];
};

type Cart = {
  restaurant?: {
    id: number;
    name: string;
  } | null;
  items: CartItem[];
  subtotal: number;
  delivery_fee: number;
  total: number;
};

export default function CartScreen() {
  const [cart, setCart] = useState<Cart>({
    restaurant: null,
    items: [],
    subtotal: 0,
    delivery_fee: 0,
    total: 0,
  });

  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    console.log('Chargement du panier...');

    const response = await api('cart.get');

    console.log('Réponse panier :', response);

    if (response.success) {
      setCart(response.data);
    } else {
      console.log(
        'Erreur panier :',
        response.message
      );
    }

    setLoading(false);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQuantity = async (
    item: CartItem,
    quantity: number
  ) => {
    if (quantity < 1) {
      return;
    }

    console.log(
      'Modification quantité :',
      item.id,
      quantity
    );

    const response = await api('cart.update', {
      cart_item_id: item.id,
      quantity,
    });

    console.log(
      'Réponse modification panier :',
      response
    );

    if (response.success) {
      setCart(response.data);
    } else {
      console.log(
        'Erreur modification panier :',
        response.message
      );
    }
  };

  const removeItem = async (item: CartItem) => {
    console.log(
      'Suppression article :',
      item.id
    );

    const response = await api('cart.remove', {
      cart_item_id: item.id,
    });

    console.log(
      'Réponse suppression panier :',
      response
    );

    if (response.success) {
      setCart(response.data);
    } else {
      console.log(
        'Erreur suppression panier :',
        response.message
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>
          Chargement du panier...
        </Text>
      </View>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          Mon panier
        </Text>

        <Text style={styles.empty}>
          Votre panier est vide.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mon panier
      </Text>

      {cart.restaurant && (
        <Text style={styles.restaurant}>
          Restaurant :{' '}
          {cart.restaurant.name}
        </Text>
      )}

      <FlatList
        data={cart.items}
        keyExtractor={(item) =>
          String(item.id)
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemName}>
              {item.name}
            </Text>

            <Text>
              Prix : {item.unit_price} FCFA
            </Text>

            <Text>
              Quantité : {item.quantity}
            </Text>

            <View style={styles.actions}>
              <Pressable
                style={styles.smallButton}
                onPress={() =>
                  updateQuantity(
                    item,
                    item.quantity - 1
                  )
                }
              >
                <Text style={styles.buttonText}>
                  −
                </Text>
              </Pressable>

              <Text style={styles.quantity}>
                {item.quantity}
              </Text>

              <Pressable
                style={styles.smallButton}
                onPress={() =>
                  updateQuantity(
                    item,
                    item.quantity + 1
                  )
                }
              >
                <Text style={styles.buttonText}>
                  +
                </Text>
              </Pressable>
            </View>

            {item.options &&
              item.options.length > 0 && (
                <Text>
                  Options :{' '}
                  {item.options
                    .map(
                      (option) =>
                        option.name
                    )
                    .join(', ')}
                </Text>
              )}

            <Pressable
              style={styles.removeButton}
              onPress={() =>
                removeItem(item)
              }
            >
              <Text style={styles.removeText}>
                Supprimer
              </Text>
            </Pressable>
          </View>
        )}
      />

      <View style={styles.summary}>
        <Text>
          Sous-total : {cart.subtotal} FCFA
        </Text>

        <Text>
          Livraison : {cart.delivery_fee} FCFA
        </Text>

        <Text style={styles.total}>
          Total : {cart.total} FCFA
        </Text>
      </View>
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
    marginBottom: 20,
  },

  restaurant: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  empty: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
  },

  item: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 12,
  },

  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },

  smallButton: {
    backgroundColor: '#000',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 6,
  },

  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  quantity: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 20,
  },

  removeButton: {
    marginTop: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    alignItems: 'center',
  },

  removeText: {
    fontSize: 15,
    fontWeight: 'bold',
  },

  summary: {
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    paddingTop: 15,
    marginTop: 10,
  },

  total: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
});
