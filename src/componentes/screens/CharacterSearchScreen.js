import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

export default function CharacterSearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (searchQuery.length > 2) {
      setLoading(true);
      try {
        const response = await fetch(`https://swapi.online/api/people/?search=${searchQuery}`);
        const data = await response.json();
        setSearchResults(data);
      } catch (error) {
        console.error("Erro ao buscar personagens:", error);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    } else {
      setSearchResults([]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Busca de Personagens</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o nome de um personagem"
        value={searchQuery}
        onChangeText={text => {
          setSearchQuery(text);
          if (text.length > 2) {
            handleSearch();
          } else {
            setSearchResults([]);
          }
        }}
      />
      
      {loading && <ActivityIndicator size="small" color="#0000ff" />}
      
      <FlatList
        data={searchResults}
        keyExtractor={(item, index) => String(index)}
        renderItem={({ item }) => (
          <View style={styles.resultItem}>
            <Text style={styles.resultText}>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={() => (
          !loading && searchQuery.length > 2 ? (
            <Text style={styles.noResults}>Nenhum resultado encontrado.</Text>
          ) : null
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20, padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  resultItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultText: { fontSize: 16 },
  noResults: { textAlign: 'center', marginTop: 10, color: 'gray' },
}); 