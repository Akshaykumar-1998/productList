import React from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAppSelector } from '../redux/hooks';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';

const { width, height } = Dimensions.get('window');

export type RootStackParamList = {
  Tabs: undefined;
  ProductDetail: { productId: number };
};

export type TabParamList = {
  Home: undefined;
  Cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  const cartCount = useAppSelector(state =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#6b7280',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName = '';
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Cart') iconName = focused ? 'cart' : 'cart-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: 'Cart',
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#2563eb',
            color: '#fff',
            fontWeight: '700',
          },
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
   
      <LinearGradient
        colors={['#326ba2', '#4a90e2']}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={styles.safeArea}>
          <Stack.Navigator
            screenOptions={{
              headerStyle: styles.safeHeader,
              headerTitleStyle: styles.headerTitle,
              contentStyle: styles.safeArea,
            }}
          >
            <Stack.Screen
              name="Tabs"
              component={TabNavigator}
              options={{ headerShown: false }}
            />
          <Stack.Screen
  name="ProductDetail"
  component={ProductDetailScreen}
  options={{
    title: 'Product Details',
    headerStyle: { backgroundColor: '#fff' },
    headerTitleStyle: { color: '#326ba2' }, 
    headerTintColor: '#326ba2', 
  }}
/>

          </Stack.Navigator>
        </SafeAreaView>
      </LinearGradient>
    </NavigationContainer>
  );
};

export default AppNavigator;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent', 
  },
  safeHeader: {
    backgroundColor: 'transparent',
  },
  headerContainer: {
    height: height * 0.08,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.04,
    borderBottomWidth: 0,
    borderColor: 'transparent',
    borderRadius: width * 0.03,
    marginHorizontal: width * 0.02,
    marginVertical: height * 0.005,
  },
  headerTitle: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: '#fff',
  },
});
