
import { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {

   const [pokemon, setPokemon] = useState(null);

  useEffect(() => {

    const buscarPokemon = async () => {
      const resposta = await fetch(
        'https://pokeapi.co/api/v2/pokemon/gengar'
      );

      const dados = await resposta.json();
      setPokemon(dados);

    };
    buscarPokemon();
  }, []);


  return (

    <View style={styles.container}>
      <Text style={styles.titulo}> Pokemon </Text>

      {pokemon && (
        <View style={styles.card}>
          <Image source={{ uri: pokemon.sprites.front_default }} style={styles.imagem}/>
          <Text style={styles.nome}> {pokemon.name.toUpperCase()} </Text>
          <Text>ID: {pokemon.id}</Text>
          <Text> Altura: {pokemon.height / 10} m</Text>
          <Text>Peso: {pokemon.weight / 10} kg </Text>
          <Text> Experiência: {pokemon.base_experience}</Text>
        </View>
      )}
    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#f5f5f5'
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25
  },

  card: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    width: '100%'
  },

  imagem: {
    width: 180,
    height: 180
  },

  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  }

});
