import React, { useState, useMemo, useRef, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Modal,
  ScrollView,
  TextInput
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePickerModal from "react-native-modal-datetime-picker";

// 🔹 Composant individuel optimisé pour un jour
const DayItem = React.memo(({ item, isSelected, onSelect }) => (
  <TouchableOpacity
    onPress={() => onSelect(item.fullDate)}
    style={[styles.dateItem, isSelected && styles.dateItemActive]}
  >
    <Text style={[styles.dayText, isSelected && styles.dayTextActive]}>
      {item.dayName}
    </Text>
    <Text style={[styles.dateText, isSelected && styles.dateTextActive]}>
      {item.day}
    </Text>
  </TouchableOpacity>
));

const RendezVousScreen = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const flatListRef = useRef(null);

  const [specialty, setSpecialty] = useState("");
  const [doctor, setDoctor] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [symptoms, setSymptoms] = useState("");

  // 🔹 Données d'exemple
  const appointmentsByDate = {
    "2025-10-05": [
      {
        id: 1,
        time: "08h00",
        name: "Dr. NEMLIN Linda",
        specialty: "Dermatologue",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
        status: "Annulé",
      },
    ],
    "2025-10-08": [
      {
        id: 2,
        time: "11h00",
        name: "Dr. YESUFU Akim",
        specialty: "Gynécologue",
        image: "https://randomuser.me/api/portraits/men/22.jpg",
        status: "Annulé",
      },
    ],
  };

  // 🔹 Formate une date en clé lisible
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = ("0" + (date.getMonth() + 1)).slice(-2);
    const day = ("0" + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  };

  // 🔹 Génère 30 jours autour de la date sélectionnée
  const generateDaysAround = (centerDate, range = 15) => {
    const days = [];
    for (let i = -range; i <= range; i++) {
      const date = new Date(centerDate);
      date.setDate(centerDate.getDate() + i);
      days.push({
        key: date.toISOString(),
        day: date.getDate(),
        month: date.getMonth(),
        dayName: date.toLocaleString("fr-FR", { weekday: "short" }),
        fullDate: new Date(date),
      });
    }
    return days;
  };

  // 🔹 Liste mémoïsée de jours
  const allDays = useMemo(() => generateDaysAround(selectedDate, 15), [selectedDate]);

  // 🔹 Liste de rendez-vous du jour
  const appointmentsToShow = appointmentsByDate[formatDate(selectedDate)] || [];

  // 🔹 Gestion du DatePicker
  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);
  const handleConfirm = (date) => {
    setSelectedDate(date);
    hideDatePicker();
  };

  // 🔹 Gestion de la modale
  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  // 🔹 Rendu optimisé d'un jour
  const renderDayItem = useCallback(
    ({ item }) => {
      const isSelected = formatDate(selectedDate) === formatDate(item.fullDate);
      return <DayItem item={item} isSelected={isSelected} onSelect={setSelectedDate} />;
    },
    [selectedDate]
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔸 HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("Accueil")}>
          <Ionicons name="arrow-back" size={24} color="#1E1E1E" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Rendez-vous</Text>
          <Text style={styles.selectedDateText}>
            {selectedDate.toLocaleDateString("fr-FR", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </Text>
        </View>
        <TouchableOpacity onPress={showDatePicker}>
          <Ionicons name="calendar-outline" size={30} color="#1E1E1E" />
        </TouchableOpacity>
      </View>

      {/* 🔸 DATE PICKER */}
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />

      {/* 🔸 LISTE HORIZONTALE DES JOURS */}
      <View style={styles.dateWrapper}>
        <FlatList
          ref={flatListRef}
          data={allDays}
          horizontal
          renderItem={renderDayItem}
          keyExtractor={(item) => item.key}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateContainer}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews
        />
      </View>

      {/* 🔸 RENDEZ-VOUS */}
      <View style={{ flex: 1, padding: 16 }}>
        {appointmentsToShow.length > 0 ? (
          appointmentsToShow.map((appt) => (
            <View key={appt.id} style={styles.timelineItem}>
              <View style={styles.timeContainer}>
                <Text style={styles.timeText}>{appt.time}</Text>
              </View>
              <View style={styles.card}>
                <View style={styles.cardTop}>
                  <Image source={{ uri: appt.image }} style={styles.avatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{appt.name}</Text>
                    <Text style={styles.specialty}>{appt.specialty}</Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color="#222"
                    style={{ marginLeft: 5 }}
                  />
                </View>
                <View style={styles.cardBottom}>
                  <Text style={styles.rebook}>Reporter</Text>
                  <Text style={styles.cancel}>{appt.status}</Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.noAppointments}>
            <Ionicons name="calendar-clear-outline" size={204} color="#c2c1d8b9" />
            <Text style={{ fontSize: 16, color: "#777" }}>
              Aucun rendez-vous pour cette date
            </Text>
          </View>
        )}
      </View>

      {/* 🔸 BOUTON FLOTTANT */}
      <TouchableOpacity style={styles.fab} onPress={openModal}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>

      {/* 🔸 MODAL */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>NOUVEAU RENDEZ-VOUS</Text>

            <ScrollView>
              <View style={styles.modalRow}>
                <Text>Choisissez Une Spécialité</Text>
                <TouchableOpacity onPress={() => setSpecialty("Gynécologue")}>
                  <TextInput
                    style={styles.input}
                    editable={false}
                    value={specialty || "Sélectionner une spécialité"}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.modalRow}>
                <Text>Choisissez Votre Médecin</Text>
                <TouchableOpacity onPress={() => setDoctor("Dr. Linda")}>
                  <TextInput
                    style={styles.input}
                    editable={false}
                    value={doctor || "Sélectionner un médecin"}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.modalRow}>
                <Text>Date Disponible</Text>
                <TouchableOpacity onPress={() => setAppointmentDate("2025-10-08")}>
                  <TextInput
                    style={styles.input}
                    editable={false}
                    value={appointmentDate || "Sélectionner une date"}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.modalRow}>
                <Text>Heure de Rendez-vous</Text>
                <TouchableOpacity onPress={() => setAppointmentTime("11:00")}>
                  <TextInput
                    style={styles.input}
                    editable={false}
                    value={appointmentTime || "Sélectionner une heure"}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.modalRow}>
                <Text>Symptômes</Text>
                <TouchableOpacity onPress={() => setSymptoms("Douleur abdominale")}>
                  <TextInput
                    style={styles.input}
                    editable={false}
                    value={symptoms || "Sélectionner des symptômes"}
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.modalButton} onPress={closeModal}>
                <Text style={styles.modalButtonText}>Validé</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

// 🎨 STYLES
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F7FA", marginTop: 5 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 45,
    backgroundColor: "#FFF",
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#1E1E1E" },
  selectedDateText: { fontSize: 14, color: "#777", marginTop: 5 },

  dateWrapper: {
    backgroundColor: "#FFF",
    paddingVertical: 8,
    marginTop: -10,
  },
  dateContainer: { alignItems: "center", paddingHorizontal: 10 },
  dateItem: {
    width: 55,
    height: 70,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F1F1F3",
    marginHorizontal: 4,
  },
  dateItemActive: {
    backgroundColor: "#cdc6f7d3",
    borderColor: "#1D0359",
    borderWidth: 1.5,
  },
  dayText: { color: "#000", fontSize: 14 },
  dateText: { color: "#000", fontWeight: "600", fontSize: 16 },
  dayTextActive: { color: "#4B3EFF" },
  dateTextActive: { color: "#4B3EFF" },

  timelineItem: { flexDirection: "row", marginBottom: 25 },
  timeContainer: { width: 60, justifyContent: "center", alignItems: "center" },
  timeText: {
    backgroundColor: "#E5E5E5",
    color: "#555",
    fontWeight: "500",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    fontSize: 13,
  },
  card: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardTop: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 45, height: 45, borderRadius: 25, marginRight: 10 },
  name: { fontSize: 15, fontWeight: "600", color: "#1E1E1E" },
  specialty: { fontSize: 13, color: "#777" },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingHorizontal: 5,
  },
  rebook: { color: "#1d0359ff", fontWeight: "500", fontSize: 14 },
  cancel: { color: "#E51C1F", fontWeight: "500", fontSize: 14 },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,
    backgroundColor: "#2C056E",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(84, 74, 94, 0.5)",
  },
  modalContainer: {
    backgroundColor: "#5b46d496",
    padding: 20,
    borderRadius: 12,
    width: 300,
    maxHeight: 400,
    
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    textAlign: "center",
    color:"#fff",
  },
  modalRow: {
    marginBottom: 15,
  },
  modalButton: {
    backgroundColor: "#2b056e7a",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  modalButtonText: {
    color: "#fff",
    fontWeight: "500",
    fontSize: 16,
  },
  input: {
    height: 40,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    marginTop: 5,
    color:"#fff",
  },
  noAppointments: {
  flex: 1, 
  justifyContent: "center", 
  alignItems: "center",
  textAlign: "center", 
},

});

export default RendezVousScreen;
