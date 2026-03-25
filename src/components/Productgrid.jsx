import React from "react";
import { View, Text } from "react-native";
import ProductCard from "./Productcard";

const ProductGrid = ({ products, onWishlist, onAdd, wishlistItems }) => {
  if (products.length === 0) {
    return (
      <View className="flex-1 items-center pt-10">
        <Text className="text-base text-gray-400">
          No products found
        </Text>
      </View>
    );
  }

  return (
    <View className="px-4 flex-row flex-wrap justify-between">
      {products.map((item) => (
        
        <ProductCard
          key={item.id}
          item={item}
          onWishlist={onWishlist}
          onAdd={onAdd}
          isWishlisted={wishlistItems?.some((p) => p.id === item.id)}
        />
      ))}
    </View>
  );
};

export default ProductGrid;