import { StyleSheet, Text, View,Image } from 'react-native';
import 'react-native-gesture-handler';
import React, { useState, useEffect,} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import RegisterScreen from './src/componentes/screens/RegisterScreen';
import CharacterSelectScreen from './src/componentes/screens/CharacterSelectScreen';
import ProfileScreen from './src/componentes/screens/ProfileScreen';



const Stack = createStackNavigator();

export default function App() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    
    const checkUserStatus = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          setIsRegistered(true);
        }
      } catch (error) {
        console.error("Erro ao verificar o status do usuário:", error);
      } finally {
        setIsLoading(false);
      }
    };
    checkUserStatus();
  }, []);
  
  if (isLoading) {
    return null; 
  }
  
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={isRegistered ? "Profile" : "Register"}>
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="CharacterSelect" component={CharacterSelectScreen} options={{ headerShown: false}}/>
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});