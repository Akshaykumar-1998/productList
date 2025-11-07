import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { getProducts } from '../redux/slices/productsSlice';
import Loader from '../components/Loader';
import { Product } from '../types';
import { formatCurrency } from '../utils/helpers'; 
const { width, height } = Dimensions.get('window');

type Props = {
  navigation: any;
};

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(state => state.products);
  const [query, setQuery] = useState('');

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }, [items, query]);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <View style={styles.productCard}>
        <TouchableOpacity
          style={styles.cardInner}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate('ProductDetail', { productId: item.id })
          }
        >
          <Image
            source={{ uri: item.image }}
            style={styles.productImage}
            resizeMode="contain"
          />
          <Text style={styles.productName} numberOfLines={2}>
            {item.title}
          </Text>
         <Text style={styles.productPrice}>{formatCurrency(item.price)}</Text>

          <LinearGradient
            colors={['#326ba2', '#5fa4e3']}
            style={styles.viewButtonGradient}
          >
            <Text style={styles.viewButtonText}>View</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    ),
    [navigation]
  );

  if (loading) return <Loader />;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchWrap}>
        <TextInput
          placeholder="Search products..."
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
          placeholderTextColor="#888"
        />
      </View>

      {error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderItem}
          keyExtractor={item => String(item.id)}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productsContainer}
          columnWrapperStyle={styles.rowContainer}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  searchWrap: {
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.015,
  },
  searchInput: {
    backgroundColor: '#fff',
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.04,
    borderRadius: width * 0.03,
    fontSize: width * 0.04,
    color: '#333',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  productsContainer: {
    paddingBottom: height * 0.05,
    paddingHorizontal: width * 0.02,
  },
  rowContainer: {
    justifyContent: 'space-between',
  },
  productCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: width * 0.03,
    marginVertical: height * 0.015,
    marginHorizontal: width * 0.015,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingVertical: height * 0.02,
  },
  productImage: {
    width: width * 0.35,
    height: height * 0.18,
    borderRadius: width * 0.02,
  },
  productName: {
    fontSize: width * 0.035,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
    marginTop: height * 0.01,
    minHeight: height * 0.045,
    paddingHorizontal: width * 0.02,
  },
  productPrice: {
    color: '#326ba2',
    fontWeight: 'bold',
    fontSize: width * 0.04,
    marginTop: height * 0.005,
  },
  viewButtonGradient: {
    borderRadius: width * 0.02,
    paddingVertical: height * 0.012,
    alignItems: 'center',
    width: width * 0.3,
    marginTop: height * 0.015,
  },
  viewButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: width * 0.035,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#d9534f',
    fontSize: width * 0.04,
    fontWeight: '500',
  },
  emptyText: {
    fontSize: width * 0.04,
    color: '#777',
    marginTop: height * 0.02,
  },
});
