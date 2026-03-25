import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, TouchableOpacity } from "react-native";

const NAV_TABS = [
  { label: "Home", icon: "home" },
  { label: "Wishlist", icon: "heart" },
  { label: "Cart", icon: "cart" },
  { label: "Orders", icon: "cube-outline" },
];

const BottomNavBar = ({ activeTab = "Home", onTabPress }) => {
  return (
    <View className="absolute bottom-0 left-0 right-0 bg-white  flex-row justify-around py-3 pb-5 border-t border-orange-800 ">
      {NAV_TABS.map((tab) => {
        const isActive = tab.label === activeTab;

        return (
          <TouchableOpacity
            key={tab.label}
            className="items-center"
            onPress={() => onTabPress && onTabPress(tab.label)}
            >
            {/* ✅ ICON */}
            <Ionicons
              name={isActive ? tab.icon.replace("-outline", "") : tab.icon}
              size={22}
              color={isActive ? "#f97316" : "#9ca3af"}
            />

            {/* ✅ LABEL */}
            <Text
              className={`text-[11px] mt-1 ${
                isActive
                  ? "text-orange-500 font-bold"
                  : "text-gray-400"
              }`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNavBar;