import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

export default function CustomDrawer({ navigation }) {
  // État pour suivre l'élément de menu sélectionné
  const [selectedItem, setSelectedItem] = useState('Accueil');

  const handlePress = (item) => {
    setSelectedItem(item);
    // Naviguer vers l'écran correspondant
    navigation.navigate(item);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar} />
        <Text style={styles.brand}>NEXUS</Text>
        <Text style={styles.greeting}>Salut, <Text style={styles.name}>Astride👋</Text></Text>
        <View style={styles.line} />
      </View>

      {/* Menu Accueil */}
      <TouchableOpacity
        style={selectedItem === 'Accueil' ? styles.menuItemSelected : styles.menuItem}
        onPress={() => handlePress("Accueil")}
      >
        <Ionicons 
          name="home-outline" 
          size={24} 
          color={selectedItem === 'Accueil' ? "#1A005F" : "#FFF"} 
        />
        <Text style={selectedItem === 'Accueil' ? styles.menuTextSelected : styles.menuText}>
          Accueil
        </Text>
      </TouchableOpacity>

      {/* Menu Notification */}
      <TouchableOpacity
        style={selectedItem === 'Notification' ? styles.menuItemSelected : styles.menuItem}
        onPress={() => handlePress("Notification")}
      >
        <Ionicons 
          name="notifications-outline" 
          size={24} 
          color={selectedItem === 'Notification' ? "#1A005F" : "#FFF"} 
        />
        <Text style={selectedItem === 'Notification' ? styles.menuTextSelected : styles.menuText}>
          Notifications
        </Text>
      </TouchableOpacity>

      {/* Menu Message */}
      <TouchableOpacity
        style={selectedItem === 'Message' ? styles.menuItemSelected : styles.menuItem}
        onPress={() => handlePress("ListeDoctor")}
      >
        <Ionicons 
          name="mail-outline" 
          size={24} 
          color={selectedItem === 'Message' ? "#1A005F" : "#FFF"} 
        />
        <Text style={selectedItem === 'Message' ? styles.menuTextSelected : styles.menuText}>
          Messages
        </Text>
      </TouchableOpacity>

      {/* Menu Résultat */}
      <TouchableOpacity
        style={selectedItem === 'Résultat' ? styles.menuItemSelected : styles.menuItem}
        onPress={() => handlePress("Résultat")}
      >
        <Ionicons 
          name="alert-circle-outline" 
          size={24} 
          color={selectedItem === 'Résultat' ? "#1A005F" : "#FFF"} 
        />
        <Text style={selectedItem === 'Résultat' ? styles.menuTextSelected : styles.menuText}>
          Résultats
        </Text>
      </TouchableOpacity>

      <View style={styles.bottomSection}>
        {/* Menu Paramètres */}
        <TouchableOpacity style={styles.menuItem}>
          <FontAwesome5 name="cog" size={22} color="#FFF" />
          <Text style={styles.menuText}>Paramètres</Text>
        </TouchableOpacity>

        {/* Menu Déconnexion */}
        <TouchableOpacity style={styles.menuItem}>
          <MaterialCommunityIcons name="logout" size={22} color="#FFF" />
          <Text style={styles.menuText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2E0A81',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 40,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#CFCBEF',
    marginBottom: 10,
  },
  brand: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 16,
  },
  greeting: {
    color: '#CFCBEF',
    fontSize: 14,
  },
  name: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  line: {
    height: 1,
    backgroundColor: '#CFCBEF',
    marginTop: 12,
    width: '100%',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuItemSelected: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  menuText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  menuTextSelected: {
    color: '#1A005F',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  bottomSection: {
    position: 'absolute',
    bottom: 40,
    left: 20,
  },
});
