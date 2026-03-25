import "./global.css"; // MUST be the very first import
import { Text, View } from "react-native";
import HomeScreen from "./src/screens/Homescreen";
export default function App() {
  return (
    <HomeScreen/>
  );
}