import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { CartItem as CI } from '../types';
import colors from '../constants/colors';
import { formatCurrency } from '../utils/helpers';

type Props = {
  item: CI;
  onRemove: (id: number) => void;
};

const CartItem: React.FC<Props> = ({ item, onRemove }) => {
  return (
    <View style={styles.row}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>
          {item.title}
        </Text>
        <Text style={styles.qty}>Qty: {item.quantity}</Text>
        <Text style={styles.price}>{formatCurrency(item.price * item.quantity)}</Text>
      </View>
      <TouchableOpacity style={styles.removeBtn} onPress={() => onRemove(item.id)}>
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 12,
    marginVertical: 8,
    alignItems: 'center',
    elevation: 1,
  },
  image: {
    width: 64,
    height: 64,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  qty: {
    color: colors.muted,
    marginTop: 6,
  },
  price: {
    marginTop: 6,
    fontWeight: '700',
    color: colors.primary,
  },
  removeBtn: {
    padding: 6,
  },
  removeText: {
    color: colors.danger,
    fontWeight: '600',
  },
});
