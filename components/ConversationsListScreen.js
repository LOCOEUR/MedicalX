import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Swipeable } from 'react-native-gesture-handler';

const doctors = [
  { id: '1', name: 'Docteur X', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: '2', name: 'Docteur Y', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: '3', name: 'Docteure Z', avatar: 'https://i.pravatar.cc/150?img=3' },
];

export default function ConversationsListScreen({ navigation }) {
  const handleDelete = (doctor) => {
    Alert.alert(
      'Supprimer la conversation',
      `Voulez-vous supprimer la conversation avec ${doctor.name} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', onPress: () => console.log('Supprimé:', doctor.name) },
      ]
    );
  };

  const renderRightActions = (doctor) => (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => handleDelete(doctor)}
    >
      <Ionicons name="trash-outline" size={24} color="#fff" />
      <Text style={styles.deleteText}>Supprimer</Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => (
    <Swipeable
      renderRightActions={() => renderRightActions(item)}
      renderLeftActions={() => renderRightActions(item)}
    >
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => navigation.navigate('Messages', { doctor: item })}
      >
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.subtitle}>Dernier message...</Text>
        </View>
      </TouchableOpacity>
    </Swipeable>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("Accueil")}>
          <Ionicons name="arrow-back" size={24} color="#021375ff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Messages</Text>

        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#021375ff" />
        </TouchableOpacity>
      </View>

      {/* LISTE */}
      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FF',
    marginTop:40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  headerTitle: {
    color: '#2853a3ff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 10,
    padding: 12,
    elevation: 2,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#90CAF9',
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1565C0',
  },
  subtitle: {
    color: '#607D8B',
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: '#E53935',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    marginVertical: 6,
    borderRadius: 10,
  },
  deleteText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },
});
