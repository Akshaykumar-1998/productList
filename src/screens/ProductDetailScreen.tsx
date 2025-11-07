import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ToastAndroid,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { addToCart } from '../redux/slices/cartSlice';
import { formatCurrency } from '../utils/helpers';
import colors from '../constants/colors';

const { width, height } = Dimensions.get('window');

type Props = {
  route: any;
  navigation: any;
};

const ProductDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { productId } = route.params as { productId: number };
  const product = useAppSelector(state =>
    state.products.items.find(p => p.id === productId),
  );
  const dispatch = useAppDispatch();

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.muted }}>Product not found.</Text>
      </View>
    );
  }

  const onAdd = () => {
    dispatch(addToCart({ product, quantity }));
    ToastAndroid.show(`${quantity} item(s) added to cart`, ToastAndroid.SHORT);

    navigation.navigate('Tabs', { screen: 'Cart' });
  };

  const increaseQty = () => setQuantity(q => q + 1);
  const decreaseQty = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const totalPrice = useMemo(() => product.price * quantity, [product, quantity]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />

      <View style={styles.card}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        <Text style={styles.description}>{product.description}</Text>


        <View style={styles.qtyContainer}>
          <TouchableOpacity style={styles.qtyButton} onPress={decreaseQty}>
            <Text style={styles.qtyButtonText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.qtyValue}>{quantity}</Text>

          <TouchableOpacity style={styles.qtyButton} onPress={increaseQty}>
            <Text style={styles.qtyButtonText}>＋</Text>
          </TouchableOpacity>
        </View>

   
        <Text style={styles.totalPrice}>Total: {formatCurrency(totalPrice)}</Text>

    
        <TouchableOpacity activeOpacity={0.85} onPress={onAdd}>
          <LinearGradient
            colors={['#326ba2', '#5fa4e3']}
            style={styles.gradientButton}
          >
            <Text style={styles.buttonText}>Add to Cart</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    padding: width * 0.04,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: height * 0.35,
    backgroundColor: colors.card,
    borderRadius: width * 0.03,
    marginBottom: height * 0.02,
  },
  card: {
    backgroundColor: colors.card,
    padding: width * 0.04,
    borderRadius: width * 0.03,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  title: {
    fontSize: width * 0.045,
    fontWeight: '700',
    color: colors.text,
  },
  price: {
    marginTop: height * 0.01,
    fontSize: width * 0.045,
    fontWeight: '800',
    color: colors.primary,
  },
  description: {
    marginTop: height * 0.015,
    color: colors.muted,
    lineHeight: height * 0.025,
    fontSize: width * 0.035,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: height * 0.025,
  },
  qtyButton: {
    width: width * 0.1,
    height: width * 0.1,
    borderRadius: width * 0.05,
    backgroundColor: '#e0e7ef',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
  },
  qtyButtonText: {
    fontSize: width * 0.065,
    fontWeight: '700',
    color: colors.primary,
  },
  qtyValue: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: colors.text,
    marginHorizontal: width * 0.05,
  },
  totalPrice: {
    textAlign: 'center',
    marginTop: height * 0.02,
    fontSize: width * 0.045,
    fontWeight: '700',
    color: colors.primary,
  },
  gradientButton: {
    borderRadius: width * 0.03,
    paddingVertical: height * 0.018,
    alignItems: 'center',
    marginTop: height * 0.03,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: width * 0.04,
    letterSpacing: 0.5,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
