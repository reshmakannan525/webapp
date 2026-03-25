import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, Alert, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const OrdersScreen = ({ route, navigation }) => {
  const { orders } = route.params;
  const [paymentMethod, setPaymentMethod] = useState("");

  useEffect(() => {
    if (orders.length > 0) {
      // Ask payment method on screen load
      Alert.prompt(
        "Payment Method",
        "Enter your payment method (Cash, Card, UPI):",
        (method) => {
          if (!method) return;

          setPaymentMethod(method);

          // Confirm the order
          Alert.alert(
            "Confirm Order",
            `Do you want to place the order with ${method}?`,
            [
              { text: "Cancel", style: "cancel" },
              {
                text: "Confirm",
                onPress: () => {
                  Alert.alert("Success", "Your order has been placed! 🎉");
                },
              },
            ]
          );
        }
      );
    }
  }, []);

  return (
    <View className="flex-1 p-4 bg-gray-100">
      <Text className="text-xl font-bold mb-3">My Orders 📦</Text>

      {orders.length === 0 ? (
        <Text className="text-gray-400 text-center mt-10">
          No orders yet
        </Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View className="flex-row bg-white p-3 mb-3 rounded-xl shadow">
              <Image
                source={{ uri: item.image }}
                className="w-20 h-20 rounded-lg"
              />

              <View className="ml-3 flex-1">
                <Text className="font-bold">{item.name}</Text>
                <Text className="text-gray-500">₹{Number(item.price).toFixed(2)}</Text>

                <View className="flex-row items-center mt-1">
                  <Ionicons name="checkmark-done" size={16} color="green" />
                  <Text className="text-green-600 ml-1 text-xs">Delivered</Text>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default OrdersScreen;