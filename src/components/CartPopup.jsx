import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

const CartPopup = ({ visible, itemName, cartCount, onViewCart }) => {
  if (!visible) return null;

  return (
    <View className="absolute bottom-20 left-4 right-4 bg-gray-900 rounded-2xl p-4 shadow-lg flex-row items-center justify-between">
      
      {/* Text Section */}
      <View className="flex-1">
        <Text className="text-sm text-gray-300 text-bold">Added to Cart</Text>
        <Text className="font-bold text-white" numberOfLines={1}>
          {itemName}
        </Text>
        <Text className="text-xs text-gray-400">
          {cartCount} item(s) in cart
        </Text>
      </View>

      {/* Button */}
      <TouchableOpacity
        onPress={onViewCart}
        className="bg-orange-500 px-4 py-2 rounded-lg"
      >
        <Text className="text-white font-bold">View</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CartPopup;