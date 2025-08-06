import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './src/navigations/AuthStack';
import MainStack from './src/navigations/MainStack';
import { useState } from 'react';

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      {user ? (
        <MainStack user={user} setUser={setUser} />
      ) : (
        <AuthStack user={user} setUser={setUser} />
      )}
    </NavigationContainer>
  );
};