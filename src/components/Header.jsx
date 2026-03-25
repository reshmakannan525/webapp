import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

/* ---------------- HEADER COMPONENT ---------------- */
const Header = ({ cartCount }) => {
  return (
    <View className="flex-row items-center justify-between px-4 pt-0 pb-4 bg-white shadow-sm">
      
      {/* Title */}
      <Text className="text-2xl font-bold text-gray-900 pt-6">
        MyStore
      </Text>

      {/* Cart Icon */}
      <TouchableOpacity className="relative">
        <Text className="text-3xl pt-6">🛒</Text>

        {cartCount > 0 && (
          <View className="absolute -top-2 -right-2 bg-red-500 rounded-full px-1.5 min-w-[18px] h-[18px] items-center justify-center">
            <Text className="text-white text-[10px] font-bold">
              {cartCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Header;