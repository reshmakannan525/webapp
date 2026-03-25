import React from "react";
import { View, Text, TextInput } from "react-native";

const SearchBar = ({ value, onChangeText }) => {
  return (
    <View className="px-4 mb-4">
      <View className="bg-gray-200 rounded-xl flex-row items-center px-3 py-2.5">
        
        <Text className="text-base text-gray-400 mr-2">🔍</Text>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Search..."
          placeholderTextColor="#9ca3af"
          className="flex-1 text-sm text-gray-900"
        />
        
      </View>
    </View>
  );
};

export default SearchBar;