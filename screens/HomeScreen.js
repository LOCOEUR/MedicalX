import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import {
  FontAwesome5,
  MaterialCommunityIcons,
  Ionicons,
} from "@expo/vector-icons";

const specialties = ["TOUS", "Cardiologie", "Dermatologie", "Généraliste", "ORL"];

const doctors = [
  {
    id: 1,
    name: "Dr. BOUBOUTOU G.",
    specialty: "Gynécologue",
    image: require("../assets/doc1.jpg"),
  },
  {
    id: 2,
    name: "Pr. SANGARE Sega",
    specialty: "Urologue",
    image: require("../assets/cardio.jpg"),
  },
  {
    id: 3,
    name: "Pr. COSME Anne",
    specialty: "Pédiatre",
    image: require("../assets/F2.jpg"),
  },
  {
    id: 4,
    name: "Dr. YESUFU Akim",
    specialty: "Gynécologue",
    image: require("../assets/doc4.jpg"),
  },
];


export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("TOUS");

  const filteredDoctors = doctors.filter(
    (doc) =>
      (selectedSpecialty === "TOUS" ||
        doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase())) &&
      (doc.name.toLowerCase().includes(search.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* --- Un peu d'espace en haut --- */}
        <View style={{ height: 46 }} />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileCircle} />
          <Text style={styles.greeting}>
            Hi, <Text style={styles.userName}>Astride👋</Text>
          </Text><Ionicons name="menu-outline" size={32} color="#1A1A2E" onPress={() => navigation.openDrawer()} />

          
        </View>

        {/* Search bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#8A82CC" />
          <TextInput
            style={styles.searchInput}
            placeholder="Entrez Spécialités"
            placeholderTextColor="#8A82CC"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Appointment card */}
        <View style={styles.appointmentCard}>
          <View style={styles.appointmentHeader}>
            <Image
              source={require('../assets/ophtalmologue.jpg')}
              style={styles.doctorImage}
            />
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.doctorName}>Dr.Humbert KADJO</Text>
              <Text style={styles.doctorSpecialty}>Médecin Généraliste</Text>
            </View>
            <Ionicons name="chevron-forward" size={26} color="#fff" />
          </View>

          <View style={styles.divider} />

          <View style={styles.appointmentInfo}>
            <View style={styles.infoItem}>
              <FontAwesome5 name="calendar-alt" size={14} color="#FFF" />
              <Text style={styles.infoText}> 19/12/2025</Text>
            </View>
            <View style={styles.infoItem}>
              <FontAwesome5 name="clock" size={14} color="#FFF" />
              <Text style={styles.infoText}> 11h00 - 11h30</Text>
            </View>
          </View>
        </View>

        {/* Espace avant les icônes */}
        <View style={{ height: 5 }} />

        {/* Icon shortcuts */}
        <View style={styles.iconsRow}>
          <TouchableOpacity style={styles.iconBox}>
            <View style={styles.iconSquare}>
              <FontAwesome5 name="user-md" size={26} color="#2A2A8C" />
            </View>
            <Text style={styles.iconLabel}>Contacts</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBox} onPress={() => navigation.navigate('Ordonnance')}>
            <View style={styles.iconSquare}>
              <MaterialCommunityIcons
                name="file-document-outline"
                size={26}
                color="#2A2A8C"
              />
            </View>
            <Text style={styles.iconLabel}>Ordonnance</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBox}  onPress={() => navigation.navigate('RendezVous')}>
            <View style={styles.iconSquare}>
              <Ionicons name="calendar-outline" size={26} color="#2A2A8C" />
            </View>
            <Text style={styles.iconLabel}>Rendez-Vous</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBox}>
            <View style={styles.iconSquare}>
              <MaterialCommunityIcons
                name="clipboard-text-outline"
                size={26}
                color="#2A2A8C"
              />
            </View>
            <Text style={styles.iconLabel}>Antécédents</Text>
          </TouchableOpacity>
        </View>

        {/* Spécialités */}
        <Text style={styles.specialtiesTitle}>Spécialités</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 5 }}
        >
          {specialties.map((spec) => {
            const selected = selectedSpecialty === spec;
            return (
              <TouchableOpacity
                key={spec}
                style={[
                  styles.specButton,
                  selected && styles.specButtonSelected,
                ]}
                onPress={() => setSelectedSpecialty(spec)}
              >
                <Text
                  style={[
                    styles.specButtonText,
                    selected && styles.specButtonTextSelected,
                  ]}
                >
                  {spec}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Un peu d’espace avant la liste */}
        <View style={{ height: 20 }} />

        {/* Doctors grid */}
        <View style={styles.doctorsGrid}>
          {filteredDoctors.map((doc) => (
            <TouchableOpacity
  key={doc.id}
  style={styles.doctorCard}
  activeOpacity={0.8}
  onPress={() => navigation.navigate("DoctorDetails", { doctor: doc })}
>
              <View style={styles.doctorImageWrapper}>
                <Image source={doc.image} style={styles.doctorCardImage} />
              </View>
              <Text style={styles.doctorCardName}>{doc.name}</Text>
              <Text style={styles.doctorCardSpecialty}>{doc.specialty}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F3FF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  // HEADER
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  profileCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#D9D9D9",
  },
  greeting: {
    fontSize: 20,
    color: "#464264",
    marginLeft: 15,
    flex: 1,
  },
  userName: {
    fontWeight: "700",
  },

  // SEARCH
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEAFD",
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 25,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#2A2A8C",
    fontWeight: "600",
  },

  // APPOINTMENT CARD
  appointmentCard: {
    backgroundColor: "#2E0A81",
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
    shadowColor: "#2E0A81",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  appointmentHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  doctorImage: {
    width: 65,
    height: 65,
    borderRadius: 35,
  },
  doctorName: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "700",
  },
  doctorSpecialty: {
    color: "#D3D1F1",
    fontSize: 14,
    marginTop: 3,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
    marginVertical: 15,
  },
  appointmentInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoText: {
    color: "#FFF",
    fontSize: 14,
    marginLeft: 6,
  },

  // ICONS
  iconsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  iconBox: {
    alignItems: "center",
    width: 80,
  },
  iconSquare: {
    width: 65,
    height: 65,
    backgroundColor: "#EFEAFD",
    borderWidth: 3,
    borderColor: "#CFCBEF",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  iconLabel: {
    color: "#1A1A2E",
    fontSize: 12,
    marginTop: 8,
    fontWeight: "600",
    textAlign: "center",
  },

  // SPECIALTIES
  specialtiesTitle: {
    fontWeight: "700",
    fontSize: 18,
    color: "#2A2A8C",
    marginBottom: 12,
  },
  specButton: {
    borderWidth: 1.5,
    borderColor: "#2A2A8C",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 18,
    marginRight: 12,
  },
  specButtonSelected: {
    backgroundColor: "#2A2A8C",
  },
  specButtonText: {
    fontSize: 13,
    color: "#2A2A8C",
    fontWeight: "600",
  },
  specButtonTextSelected: {
    color: "#FFF",
  },

  // DOCTORS GRID
  doctorsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
  },
  doctorCard: {
    width: "47%",
    backgroundColor: "#F1EFFD",
    borderRadius: 22,
    paddingVertical: 25,
    alignItems: "center",
    marginBottom: 25,
  },
  doctorImageWrapper: {
    width: 88,
    height: 88,
    borderRadius: 18,
    backgroundColor: "#F1EFFD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  doctorCardImage: {
    width: 120,
    height: 120,
    borderRadius: 15,
  },
  doctorCardName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1A2E",
    textAlign: "left",
    alignSelf: "flex-start",
    marginTop: 10,
    marginLeft: 12,
  },
  doctorCardSpecialty: {
    fontSize: 13,
    color: "#666",
    textAlign: "left",
    alignSelf: "flex-start",
    marginTop: 3,
    marginLeft: 12,
  },
});
