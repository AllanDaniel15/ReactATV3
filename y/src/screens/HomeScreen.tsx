import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function HomeScreen() {
  const [hardware, setHardware] = useState([
    {
      id: '1',
      nome: 'Placa-Mãe',
      quantidade: 1,
    },
    {
      id: '2',
      nome: 'Placa de Vídeo',
      quantidade: 1,
    },
    {
      id: '3',
      nome: 'Processador',
      quantidade: 1,
    },
    {
      id: '4',
      nome: 'Memória RAM',
      quantidade: 2,
    },
    {
      id: '5',
      nome: 'SSD',
      quantidade: 1,
    },
    {
      id: '6',
      nome: 'Fonte',
      quantidade: 1,
    },
    {
      id: '7',
      nome: 'Cooler',
      quantidade: 3,
    },
    {
      id: '8',
      nome: 'Gabinete',
      quantidade: 1,
    },
  ]);

  function removerItem(id: string) {
    const novaLista = hardware.filter(
      (item) => item.id !== id
    );

    setHardware(novaLista);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        💻 Lista de Hardware
      </Text>

      <FlatList
        data={hardware}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.nome}>
                {item.nome}
              </Text>

              <Text style={styles.quantidade}>
                Quantidade: {item.quantidade}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.botao}
              onPress={() =>
                removerItem(item.id)
              }
            >
              <Text style={styles.textoBotao}>
                Remover
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    padding: 20,
    paddingTop: 50,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
  },

  nome: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  quantidade: {
    fontSize: 16,
    marginTop: 5,
  },

  botao: {
    backgroundColor: '#FF3B30',
    padding: 10,
    borderRadius: 10,
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});