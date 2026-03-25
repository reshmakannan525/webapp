import React, { useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, View } from "react-native";

import Header from "../components/Header";
import SearchBar from "../components/Searchbar";
import CategoryFilter from "../components/Categoryfilter";
import ProductGrid from "../components/Productgrid";
import CartPopup from "../components/CartPopup";
import BottomNavBar from "../components/Bottomnavbar";

import { PRODUCTS } from "../data/products";

import WishlistScreen from "./Wishlistscreen";
import CartScreen from "./Cartscreen";
import OrdersScreen from "./Orderscreen";

const HomeScreen = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [products] = useState(PRODUCTS);

  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState("");

  const [activeTab, setActiveTab] = useState("Home");

  // ✅ Add to Cart
  const handleAddToCart = (item, qty = 1) => {
    setCartItems((prev) => [...prev, { ...item, qty }]);
    setCartCount((prev) => prev + qty);

    setLastAddedItem(item.name);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 2500);
  };

  // ✅ Wishlist Toggle
  const handleToggleWishlist = (item) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      return exists
        ? prev.filter((p) => p.id !== item.id)
        : [...prev, item];
    });
  };

  // ✅ Filter Products
  const filteredProducts = products.filter((p) => {
    const matchCat =
      activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchCat && matchSearch;
  });

  // ✅ Render Screens (MAIN FIX HERE)
  const renderScreen = () => {
    switch (activeTab) {
      case "Wishlist":
        return (
          <WishlistScreen
            wishlistedProducts={wishlist}
            cartCount={cartCount}
            toggleWishlist={handleToggleWishlist}
            addToCart={handleAddToCart}
            setActiveTab={setActiveTab}
          />
        );

      case "Cart":
        return (
          <CartScreen
            cartItems={cartItems}
            placeOrder={() => {
              setOrders(cartItems);   // move to orders
              setCartItems([]);       // clear cart
              setCartCount(0);        // reset count
              setActiveTab("Orders"); // navigate
            }}
          />
        );

      case "Orders":
        return <OrdersScreen orders={orders} />;

      default:
        return (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          >
            <Header cartCount={cartCount} />

            <SearchBar
              value={searchText}
              onChangeText={setSearchText}
            />

            <CategoryFilter
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />

            <ProductGrid
              products={filteredProducts}
              onWishlist={handleToggleWishlist}
              onAdd={handleAddToCart}
              wishlistItems={wishlist}
            />
          </ScrollView>
        );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f3f4f6" />

      <View style={{ flex: 1 }}>
        {renderScreen()}
      </View>

      {/* ✅ Cart Popup */}
      <CartPopup
        visible={showPopup}
        itemName={lastAddedItem}
        cartCount={cartCount}
        onViewCart={() => setActiveTab("Cart")}
      />

      {/* ✅ Bottom Navbar */}
      <BottomNavBar
        activeTab={activeTab}
        onTabPress={setActiveTab}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;