import React from "react";
import { ScrollView, TouchableOpacity, Text, View } from "react-native";
import { CATEGORIES } from "../data/products";

const CategoryFilter = ({ activeCategory, onSelect }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 18 }}
      className="mb-4"
    >
      <View className="flex-row gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = cat === activeCategory;

          return (
            <TouchableOpacity
              key={cat}
              onPress={() => onSelect(cat)}
              activeOpacity={0.8}
              className={`px-5 py-2 rounded-full ${
                isActive ? "bg-orange-500" : "bg-gray-200"
              }`}
            >
              <Text
                className={`text-sm ${
                  isActive
                    ? "text-white font-bold"
                    : "text-gray-700 font-medium"
                }`}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
};

export default CategoryFilter;