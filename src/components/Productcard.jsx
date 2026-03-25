import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import HeartIcon from "./Hearticon";

const ProductCard = ({ item, onWishlist, onAdd, isWishlisted }) => {
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddClick = () => {
    setIsAdded(true);
    setQuantity(1);
    onAdd(item, 1);
  };

  const handleIncrement = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    onAdd(item, newQty);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      onAdd(item, newQty);
    } else {
      setIsAdded(false);
      setQuantity(1);
      onAdd(item, 0);
    }
  };

  return (
    <View className="w-[48%] bg-white rounded-2xl mb-4 shadow-md overflow-hidden">
      {/* Image + Wishlist */}
      <View className="relative">
        <Image
          source={{ uri: item.image }}
          className="w-full h-[150px]"
          resizeMode="cover"
        />
        <TouchableOpacity
          onPress={() => onWishlist(item)}
          className="absolute top-2 right-2 bg-white w-8 h-8 rounded-full items-center justify-center shadow"
        >
          <HeartIcon filled={isWishlisted} />
        </TouchableOpacity>
      </View>

      {/* Product Info */}
      <View className="p-2.5">
        <Text className="text-[11px] text-gray-400 mb-1">{item.category}</Text>
        <Text
          className="text-[13px] font-bold text-gray-900 mb-1"
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <Text className="text-[15px] font-extrabold text-gray-900 mb-2.5">{item.price}</Text>

        {/* Add Button / Quantity Selector */}
        {!isAdded ? (
          <TouchableOpacity
            onPress={handleAddClick}
            activeOpacity={0.8}
            className="bg-orange-500 rounded-lg py-2 items-center"
          >
            <Text className="text-white font-bold text-sm">Add</Text>
          </TouchableOpacity>
        ) : (
          <View className="flex-row items-center justify-between bg-orange-100 rounded-lg px-2 py-1 mt-4">
            {/* Decrement */}
            <TouchableOpacity
              onPress={handleDecrement}
              className="bg-orange-500 w-8 h-8 rounded-full items-center justify-center"
            >
              <Text className="text-white font-bold text-lg">-</Text>
            </TouchableOpacity>

            {/* Quantity */}
            <Text className="text-gray-900 font-bold text-lg mx-2">{quantity}</Text>

            {/* Increment */}
            <TouchableOpacity
              onPress={handleIncrement}
              className="bg-orange-500 w-8 h-8 rounded-full items-center justify-center"
            >
              <Text className="text-white font-bold text-lg">+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default ProductCard;