import React from "react";
import { StatusBar } from "expo-status-bar";
import { UserProvider } from "./src/contexts/UserContext";
import Navigation from "./src/navigations/Navigation";

export default function App() {
  return (
    <UserProvider>
      <StatusBar style="dark" />
      <Navigation />
    </UserProvider>
  );
}
