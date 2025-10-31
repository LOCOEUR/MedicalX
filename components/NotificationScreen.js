import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';  // Ajout pour la navigation

// Notifications initiales
const initialNotifications = [
  { id: '1', date: '29/09/2025', title: 'Rappel de rendez-vous', message: "vous n'avez aucun messages pour l'instant" },
  { id: '2', date: '29/09/2025', title: 'Resultat disponible', message: "vous n'avez aucun messages pour l'instant" },
  { id: '3', date: '29/10/2025', title: 'Ordonnance disponible', message: "vous n'avez aucun messages pour l'instant" },
];

const NotificationItem = ({ title, message, date }) => (
  <View style={styles.notificationItem}>
    <Text style={styles.date}>{date}</Text>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.message}>{message}</Text>
  </View>
);

const Notifications = () => {
  // Navigation hook
  const navigation = useNavigation();

  // État pour gérer les notifications
  const [notifications, setNotifications] = useState(initialNotifications);

  // Fonction pour supprimer toutes les notifications
  const clearNotifications = () => {
    setNotifications([]);
  };

  const hasNotifications = notifications.length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* Bouton retour */}
        <TouchableOpacity onPress={() => navigation.navigate("Accueil")}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        {/* Icône de la corbeille qui supprime toutes les notifications */}
        <TouchableOpacity onPress={clearNotifications}>
          <Ionicons name="trash-bin" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Affiche les notifications ou l'écran vide */}
      {hasNotifications ? (
        <FlatList
          data={notifications}
          renderItem={({ item }) => (
            <NotificationItem
              date={item.date}
              title={item.title}
              message={item.message}
            />
          )}
          keyExtractor={item => item.id}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="folder-open" size={80} color="#5B3F88" />
          <Text style={styles.emptyText}>vous n'avez aucun messages pour l'instant</Text>
        </View>
      )}
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 15,
    backgroundColor: '#F0E6F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 30,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
  },
  notificationItem: {
    backgroundColor: '#E0D4F7',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    
   
  },
  date: {
    fontSize: 12,
    color: '#5B3F88',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#5B3F88',
  },
  message: {
    fontSize: 14,
    color: '#5B3F88',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: '#5B3F88',
  },
});

export default Notifications;
