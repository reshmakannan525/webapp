import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
export default function WishlistScreen({
  wishlistedProducts,
  cartCount,
  toggleWishlist,
  addToCart,
  setActiveTab,
}) {

  // ── Header ──
  const Header = () => (
    <View className="flex-row items-center justify-between px-4 py-3 bg-gray-100">
      
      <View className="w-10">
        <View className="w-9 h-9 rounded-full bg-gray-200 items-center justify-center">
          <Text className="text-lg">⚙️</Text>
        </View>
      </View>

      <Text className="flex-1 text-center text-base font-extrabold text-gray-900">
        My Wishlist ❤️
      </Text>

      <TouchableOpacity
        onPress={() => setActiveTab("Cart")}
        className="w-10 h-10 rounded-full bg-orange-500 items-center justify-center relative"
      >
        <Text className="text-lg">🛒</Text>

        {cartCount > 0 && (
          <View className="absolute -top-1 -right-1 bg-red-600 rounded-full min-w-[18px] h-[18px] items-center justify-center px-[3px] border-2 border-gray-100">
            <Text className="text-white text-[9px] font-extrabold">
              {cartCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  // ── Empty State ──
  if (wishlistedProducts.length === 0) {
    return (
      <View className="flex-1 bg-gray-100">
        <Header />

        <View className="flex-1 items-center justify-center px-10 pb-14">
          <View className="w-24 h-24 rounded-full bg-red-100 items-center justify-center mb-5">
            <Text className="text-5xl">💔</Text>
          </View>

          <Text className="text-2xl font-extrabold text-gray-900 mb-2 text-center">
            No items in wishlist
          </Text>

          <Text className="text-sm text-gray-400 text-center leading-5 mb-6">
            Tap the ❤️ on any product to save it here!
          </Text>

          <TouchableOpacity
            onPress={() => setActiveTab("Home")}
            className="bg-orange-500 px-8 py-3.5 rounded-xl"
          >
            <Text className="text-white text-[15px] font-extrabold">
              Browse Products
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // ── Item ──
  const renderItem = ({ item }) => (
    <View className="bg-white rounded-2xl flex-row overflow-hidden shadow-md">
      
      <View className="w-[130px] h-[140px] relative">
        <Image source={{ uri: item.image }} className="w-full h-full" />

        <TouchableOpacity
          onPress={() => toggleWishlist(item)}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 items-center justify-center shadow"
        >
          <Text className="text-sm">❤️</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 p-3 justify-between">
        
        <View>
          <Text className="text-[11px] text-gray-400 font-semibold uppercase mb-1">
            {item.category}
          </Text>

          <Text className="text-sm font-bold text-gray-900 mb-1" numberOfLines={2}>
            {item.name}
          </Text>

          <Text className="text-lg font-extrabold text-gray-900">
            ₹{item.price.toFixed(2)}
          </Text>
        </View>

        <View className="flex-row items-center gap-2 mt-2">
          
          <TouchableOpacity
            onPress={() => addToCart(item, 1)}
            className="flex-1 flex-row bg-orange-500 rounded-lg py-2 items-center justify-center gap-1"
          >
            <Text>🛒</Text>
            <Text className="text-white text-xs font-bold">
              Add to Cart
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => toggleWishlist(item.id)}
            className="w-9 h-9 rounded-lg bg-red-100 items-center justify-center"
          >
            <Text>🗑️</Text>
          </TouchableOpacity>

        </View>
      </View>
    </View>
  );

  // ── List Header ──
  const ListHeader = () => (
    <View className="flex-row items-center mb-3 gap-2">
      <Text className="text-sm font-bold text-gray-700">Saved Items</Text>

      <View className="bg-orange-500 rounded-full min-w-[24px] h-6 items-center justify-center px-2">
        <Text className="text-white text-xs font-extrabold">
          {wishlistedProducts.length}
        </Text>
      </View>
    </View>
  );

  // ── Main ──
  return (
    <View className="flex-1 bg-gray-100">
      <Header />

      <FlatList
        data={wishlistedProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={<ListHeader />}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 4 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View className="h-3" />}
        ListFooterComponent={<View className="h-5" />}
      />
    </View>
  );
}