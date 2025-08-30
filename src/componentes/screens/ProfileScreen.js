import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, TextInput, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CharacterSearchScreen from './CharacterSearchScreen';

export default function ProfileScreen({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [favoriteCharacter, setFavoriteCharacter] = useState(null);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUserData = await AsyncStorage.getItem('userData');
        const storedFavCharacter = await AsyncStorage.getItem('favoriteCharacter');
        
        if (storedUserData) setUserData(JSON.parse(storedUserData));
        if (storedFavCharacter) setFavoriteCharacter(JSON.parse(storedFavCharacter));
      } catch (error) {
        console.error("Erro ao carregar dados do perfil:", error);
      }
    };
    
    // Atualiza os dados sempre que a tela estiver em foco
    const unsubscribe = navigation.addListener('focus', () => {
      loadUserData();
    });

    return unsubscribe;
  }, [navigation]);

  const handleChangeCharacter = () => {
    navigation.navigate('CharacterSelect');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seu Perfil</Text>
      {userData && (
        <View>
          <Text style={styles.info}>**Nome:** {userData.name}</Text>
          <Text style={styles.info}>**E-mail:** {userData.email}</Text>
        </View>
      )}

      {favoriteCharacter ? (
        <View style={styles.favoriteContainer}>
          <Text style={styles.favoriteTitle}>Seu Personagem Favorito:</Text>
          <Text style={styles.favoriteName}>{favoriteCharacter.name}</Text>
          <Button title="Mudar Personagem" onPress={handleChangeCharacter} />
        </View>
      ) : (
        <Button title="Selecione seu Personagem Favorito" onPress={handleChangeCharacter} />
      )}
      
     
      <CharacterSearchScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  info: { fontSize: 16, marginBottom: 5 },
  favoriteContainer: {
    marginTop: 30,
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  favoriteTitle: { fontSize: 18, fontWeight: 'bold' },
  favoriteName: { fontSize: 22, color: 'blue', marginBottom: 10 },
}); 