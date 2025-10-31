import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DoctorDetailsScreen({ route, navigation }) {
  const { doctor } = route.params;

  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedHour, setSelectedHour] = useState(null);

  // Exemple de jours disponibles (peut être dynamique)
  const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
  const availableDays = ["Lundi", "Mardi", "Vendredi"]; // Jours disponibles
  const hours = {
    "Lundi": ["10h00", "11h00", "12h00", "14h00", "15h00"],
    "Mardi": ["10h00", "11h00", "12h00", "14h00", "15h00"],
    "Vendredi": ["10h00", "11h00", "12h00", "14h00", "15h00"],
  };

  const handleSelectDay = (day) => {
    setSelectedDay(day);
    setSelectedHour(null); // Réinitialiser l'heure quand un jour est sélectionné
  };

  const handleSelectHour = (hour) => {
    setSelectedHour(hour);
  };

  const isButtonDisabled = !selectedDay || !selectedHour; // Désactiver le bouton si jour ou heure non sélectionnés

  return (
    <View style={styles.container}>
      {/* En-tête violette avec flèche retour */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate("Accueil")}>
          <Ionicons name="arrow-back" size={28} color="#000000ff" />
        </TouchableOpacity>
      </View>

      {/* Carte blanche contenant les infos */}
      <View style={styles.card}>
        {/* Photo du docteur */}
        <View style={styles.imageContainer}>
          <Image source={doctor.image} style={styles.image} />
        </View>

        <Text style={styles.name}>{doctor.name}</Text>
        <Text style={styles.specialty}>{doctor.specialty}</Text>

        {/* Icônes d’action */}
        <View style={styles.iconsRow}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="call" size={22} color="#2E0A81" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="videocam" size={22} color="#2E0A81" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="chatbubble" size={22} color="#2E0A81" />
          </TouchableOpacity>
        </View>

        {/* Biographie */}
        <Text style={styles.sectionTitle}>Biographie</Text>
        <Text style={styles.bio}>
          {doctor.bio ||
            "Le Dr Yesufu Akim est gynécologue-obstétricien, spécialisé dans le suivi gynécologique, la fertilité et la santé de la femme. Il exerce à la PISAM, et propose une prise en charge attentive et personnalisée."}
        </Text>

        {/* Disponibilités */}
        <Text style={styles.sectionTitle}>Disponibilités</Text>

        {/* Sélection des jours */}
        <FlatList
          horizontal
          data={days}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.dayButton,
                availableDays.includes(item) ? styles.availableDay : styles.unavailableDay,
                selectedDay === item && styles.selectedDay,
              ]}
              onPress={() => availableDays.includes(item) && handleSelectDay(item)}
            >
              <Text
                style={[
                  styles.dayButtonText,
                  selectedDay === item && styles.selectedDayText,
                  !availableDays.includes(item) && styles.unavailableDayText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.daysContainer}
        />

        {/* Sélection des heures (uniquement si un jour est sélectionné) */}
        {selectedDay && (
          <>
            <Text style={styles.sectionTitle}>Heures disponibles</Text>
            <FlatList
              horizontal
              data={hours[selectedDay]}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.hourButton,
                    selectedHour === item && styles.selectedHour,
                  ]}
                  onPress={() => handleSelectHour(item)}
                >
                  <Text
                    style={[
                      styles.hourButtonText,
                      selectedHour === item && styles.selectedHourText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item}
              contentContainerStyle={styles.hoursContainer}
            />
          </>
        )}

        {/* Bouton rendez-vous */}
        <TouchableOpacity style={[styles.button, isButtonDisabled && styles.disabledButton]} disabled={isButtonDisabled}>
          <Text style={styles.buttonText}>Prise de Rendez-vous</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffffff" },

  header: {
    backgroundColor: "#2E0A81",
    height: 220,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  backButton: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 6,
  },

  card: {
    backgroundColor: "#FFF",
    alignItems: "center",
    padding: 20,
  },

  imageContainer: {
    alignSelf: "center",
    borderRadius: 100,
    borderWidth: 5,
    borderColor: "#FFF",
    overflow: "hidden",
    width: 160,
    height: 160,
    marginTop: -120,
  },

  image: {
    width: "100%",
    height: "100%",
    borderRadius: 70,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F1035",
    marginTop: 10,
  },

  specialty: {
    fontSize: 15,
    color: "#666",
    marginBottom: 15,
  },

  iconsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },

  iconButton: {
    backgroundColor: "#EFE9FF",
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 8,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#2E0A81",
    alignSelf: "flex-start",
    marginTop: 15,
  },

  bio: {
    fontSize: 14.5,
    color: "#444",
    marginTop: 8,
    textAlign: "justify",
  },

  availability: {
    fontSize: 15,
    color: "#444",
    marginTop: 8,
    marginBottom: 30,
  },

  daysContainer: {
    marginTop: 5,
    marginBottom: 15,
  },

  dayButton: {
    backgroundColor: "#EFE9FF",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 8,
    minWidth: 80,  // Taille uniforme et plus petite pour les boutons de jour
    justifyContent: "center",
    alignItems: "center",
  },

  availableDay: {
    backgroundColor: "#EFE9FF",
  },

  unavailableDay: {
    backgroundColor: "#D3D3D3", // Gris pour jours non disponibles
  },

  selectedDay: {
    backgroundColor: "#2E0A81",
  },

  dayButtonText: {
    color: "#2E0A81",
    fontWeight: "bold",
    fontSize: 14,
  },

  selectedDayText: {
    color: "#FFF", // Texte blanc pour les jours sélectionnés
  },

  unavailableDayText: {
    color: "#636363ff", // Gris pour les jours non disponibles
  },

  hoursContainer: {
    marginBottom: 20,
  },

  hourButton: {
    backgroundColor: "#EFE9FF",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 8,
    minWidth: 80, // Taille uniforme des boutons d'heure
    justifyContent: "center",
    alignItems: "center",
  },

  selectedHour: {
    backgroundColor: "#2E0A81",
  },

  selectedHourText: {
    color: "#FFF",
  },

  hourButtonText: {
    color: "#2E0A81",
    fontWeight: "bold",
    fontSize: 14,
  },

  button: {
    backgroundColor: "#2E0A81",
    borderRadius: 25,
    width: "90%",
    paddingVertical: 15,
    alignItems: "center",
   marginBottom: 80,
  },

  disabledButton: {
    backgroundColor: "#D3D3D3", // Gris clair
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
