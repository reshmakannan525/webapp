import React from "react";
import { Text } from "react-native";

const HeartIcon = ({ filled }) => (
  <Text className="text-[18px] text-red-500">
    {filled ? "❤️" : "🤍"}
  </Text>
);

export default HeartIcon;