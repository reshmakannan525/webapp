import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CartScreen = ({ cartItems, placeOrder }) => {
  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0
  );

  return (
    <View className="flex-1 p-4 bg-gray-100">
      <Text className="text-xl font-bold mb-3">My Cart 🛒</Text>

      <FlatList
        data={cartItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View className="flex-row bg-white p-3 mb-3 rounded-xl shadow">
            <Image
              source={{ uri: item.image }}
              className="w-20 h-20 rounded-lg"
            />

            <View className="ml-3 flex-1">
              <Text className="font-bold">{item.name}</Text>
              <Text className="text-gray-500">
                ₹{Number(item.price).toFixed(2)}
              </Text>
              <Text className="text-xs text-gray-400">
                Qty: {item.qty}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* TOTAL */}
      <View className="bg-white p-4 rounded-xl">
        <Text className="text-lg font-bold">Total: ₹{total.toFixed(2)}</Text>

        <TouchableOpacity
          onPress={placeOrder}
          className="bg-orange-500  rounded-lg flex-row justify-center items-center pt-5 pb-6 mb-20"
        >
          <Ionicons name="checkmark-circle" size={20} color="white" />
          <Text className="text-white ml-2 font-semibold">
            Proceed to Payment
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default CartScreen;