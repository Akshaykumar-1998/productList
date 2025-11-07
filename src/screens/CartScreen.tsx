import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import colors from '../constants/colors';
import { formatCurrency } from '../utils/helpers';
import {
  removeFromCart,
  clearCart,
  increaseQty,
  decreaseQty,
} from '../redux/slices/cartSlice';

const { width, height } = Dimensions.get('window');

const CartScreen: React.FC = () => {
  const items = useAppSelector(state => state.cart.items);
  const dispatch = useAppDispatch();

  const total = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );

  const removeItem = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const onClear = () => {
    if (items.length === 0) return;
    Alert.alert('Clear cart', 'Are you sure you want to remove all items?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: () => dispatch(clearCart()) },
    ]);
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.cartItem}>
      <View style={styles.row}>
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: item.image }}
            style={styles.itemImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.itemPrice}>
            {formatCurrency(item.price * item.quantity)}
          </Text>

          <View style={styles.qtyRow}>
            <View style={styles.qtyContainer}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => dispatch(decreaseQty(item.id))}
              >
                <Text style={styles.qtyButtonText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qtyValue}>{item.quantity}</Text>

              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => dispatch(increaseQty(item.id))}
              >
                <Text style={styles.qtyButtonText}>＋</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => removeItem(item.id)}>
              <LinearGradient
                colors={['#326ba2', '#4a90e2']}
                style={styles.removeButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name="trash-outline" size={18} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {items.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={it => String(it.id)}
            renderItem={renderItem}
            contentContainerStyle={{
              paddingVertical: 12,
              paddingHorizontal: width * 0.04,
            }}
          />

  
          <View style={styles.footer}>
            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={onClear}
                style={{ flex: 1 }}
              >
                <LinearGradient
                  colors={['#ef4444', '#dc2626']}
                  style={styles.clearBtn}
                >
                  <Text style={styles.clearText}>Clear Cart</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  Alert.alert('Checkout', 'Checkout flow is in Under Proccess')
                }
                style={{ flex: 1 }}
              >
                <LinearGradient
                  colors={['#2563eb', '#5fa4e3']}
                  style={styles.checkoutBtn}
                >
                  <Text style={styles.checkoutText}>Checkout</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: colors.muted,
    fontSize: width * 0.04,
  },

  cartItem: {
    backgroundColor: colors.card,
    borderRadius: width * 0.03,
    padding: width * 0.04,
    marginBottom: height * 0.015,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageWrap: {
    width: width * 0.25,
    height: width * 0.25,
    borderRadius: width * 0.03,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: width * 0.04,
  },
  itemImage: {
    width: '90%',
    height: '90%',
    borderRadius: width * 0.02,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemTitle: {
    fontSize: width * 0.04,
    fontWeight: '600',
    color: colors.text,
    marginBottom: height * 0.005,
  },
  itemPrice: {
    fontSize: width * 0.04,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: height * 0.01,
  },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: width * 0.03,
  },
  qtyButton: {
    width: width * 0.09,
    height: width * 0.09,
    borderRadius: width * 0.045,
    backgroundColor: '#e0e7ef',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonText: {
    fontSize: width * 0.06,
    fontWeight: '700',
    color: colors.primary,
  },
  qtyValue: {
    fontSize: width * 0.045,
    fontWeight: '700',
    color: colors.text,
  },
  removeButton: {
    width: width * 0.09,
    height: width * 0.09,
    borderRadius: width * 0.045,
    justifyContent: 'center',
    alignItems: 'center',
  },

  footer: {
    backgroundColor: colors.card,
    padding: width * 0.05,
    borderTopLeftRadius: width * 0.04,
    borderTopRightRadius: width * 0.04,
    elevation: 6,
  },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: height * 0.015,
  },
  totalLabel: {
    color: colors.muted,
    fontSize: width * 0.04,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: width * 0.05,
    fontWeight: '800',
    color: colors.text,
  },
  actions: {
    flexDirection: 'row',
    gap: width * 0.04,
  },
  clearBtn: {
    borderRadius: width * 0.03,
    paddingVertical: height * 0.02,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: width * 0.04,
  },
  checkoutBtn: {
    borderRadius: width * 0.03,
    paddingVertical: height * 0.02,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: width * 0.04,
  },
});
