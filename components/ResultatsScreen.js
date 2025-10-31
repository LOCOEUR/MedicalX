import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const ResultatsScreen = ({ navigation }) => {
  const patient = { nom: 'Marie Dupont', id: '2025-0145' };
  const [selectedType, setSelectedType] = useState(null);

  const examensData = {
    Labo: [
      {
        date: '30 Octobre 2025',
        examens: [
          { id: '1', nom: 'Glycémie', resultat: '5.2 mmol/L', ref: '3.9 – 6.1', interpretation: 'Normal', statut: 'normal' },
          { id: '2', nom: 'Cholestérol', resultat: '6.5 mmol/L', ref: '<5.2', interpretation: 'Élevé', statut: 'anormal' },
          { id: '3', nom: 'Créatinine', resultat: '85 µmol/L', ref: '60 – 110', interpretation: 'Normal', statut: 'normal' },
        ],
      },
      {
        date: '31 Octobre 2025',
        examens: [
          { id: '1', nom: 'Glycémie', resultat: '5.2 mmol/L', ref: '3.9 – 6.1', interpretation: 'Normal', statut: 'normal' },
          { id: '2', nom: 'Cholestérol', resultat: '6.5 mmol/L', ref: '<5.2', interpretation: 'Élevé', statut: 'anormal' },
          { id: '3', nom: 'Créatinine', resultat: '85 µmol/L', ref: '60 – 110', interpretation: 'Normal', statut: 'normal' },
        ],
      },
    ],
    Radiologie: [
      {
        date: '29 Octobre 2025',
        examens: [
          { id: '4', nom: 'Radiographie thoracique', resultat: 'Normal', ref: '-', interpretation: 'Normal', statut: 'normal' },
        ],
      },
      {
        date: '28 Octobre 2025',
        examens: [
          { id: '4', nom: 'Radiographie thoracique', resultat: 'Normal', ref: '-', interpretation: 'Normal', statut: 'normal' },
        ],
      },
    ],
  };

  const filterNormalExams = (examens) => examens.filter(exam => exam.statut === 'normal');

  const renderExam = (exam) => (
    <View key={exam.id} style={[styles.examCard, { borderLeftColor: '#4CAF50' }]}>
      <Text style={styles.examName}>{exam.nom}</Text>
      <Text style={styles.examValue}>{exam.resultat}</Text>
      <Text style={styles.examRef}>Réf: {exam.ref}</Text>
      <Text style={[styles.examInterpretation, { color: '#4CAF50' }]}>{exam.interpretation}</Text>
    </View>
  );

  const renderDateGroup = ({ item }) => {
    const normalExams = filterNormalExams(item.examens);
    if (normalExams.length === 0) return null;

    return (
      <View style={styles.dateSection}>
        <Text style={styles.dateTitle}>{item.date}</Text>
        {normalExams.map(renderExam)}

        <TouchableOpacity
          style={styles.downloadButton}
          onPress={() => handleDownloadPDF(item.date, normalExams)}
        >
          <Ionicons name="download-outline" size={20} color="#fff" />
          <Text style={styles.downloadText}>Télécharger PDF {item.date}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const handleDownloadPDF = async (date, examens) => {
    const htmlContent = `...`; // PDF content remains the same as in your original code.
    
    try {
      const { uri } = await Print.printToFileAsync({ html: htmlContent });
      await Sharing.shareAsync(uri);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de générer le PDF.');
      console.log(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileCircle} />
        <Text style={styles.greeting}>
          Hi, <Text style={styles.userName}>Astride👋</Text>
        </Text>
        <Ionicons
          name="menu-outline"
          size={32}
          color="#1A1A2E"
          onPress={() => navigation.openDrawer()}
        />
      </View>

      <View style={styles.choiceContainer}>
        {['Labo', 'Radiologie'].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.choiceButton, selectedType === type && styles.choiceButtonSelected]}
            onPress={() => setSelectedType(type)}
          >
            <Text style={[styles.choiceText, selectedType === type && styles.choiceTextSelected]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedType && (
        <>
          <Text style={styles.sectionTitle}>Résultats {selectedType}</Text>
          <FlatList
            data={examensData[selectedType]}
            keyExtractor={(item) => item.date}
            renderItem={renderDateGroup}
            scrollEnabled={false}
          />
        </>
      )}

      <Text style={styles.warningText}>
        ⚠️ Ces résultats sont strictement confidentiels. Ne les partagez qu’avec un professionnel de santé.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ededfcff', padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 12,marginTop:30, },
  profileCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#3f51b5' },
  greeting: { fontSize: 18, fontWeight: '600', color: '#1A1A2E', flex: 1 },
  userName: { color: '#3f51b5' },
  choiceContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, gap: 16 },
  choiceButton: { paddingVertical: 14, paddingHorizontal: 32, borderRadius: 12, backgroundColor: '#E0E0E0' },
  choiceButtonSelected: { backgroundColor: '#3f51b5' },
  choiceText: { fontSize: 18, color: '#1A1A2E' },
  choiceTextSelected: { 
    color: '#fff', 
    fontWeight: '600' },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#1A1A2E', 
    marginBottom: 12 },
  dateSection: { 
    marginBottom: 20 },
  dateTitle: { 
    fontSize: 16, 
    fontWeight: '600',
    color: '#3f51b5',
    marginBottom: 8 },
  examCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  examName: { fontSize: 16, fontWeight: '500', color: '#333' },
  examValue: { fontSize: 15, marginVertical: 2 },
  examRef: { fontSize: 13, color: '#777' },
  examInterpretation: { marginTop: 4, fontWeight: '600' },
  downloadButton: {
    backgroundColor: '#3f51b5',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
    gap: 8,
  },
  downloadText: { color: '#fff', fontSize: 15, fontWeight: '500' },
  warningText: { marginTop: 20, fontSize: 13, color: '#999', textAlign: 'center' },
});

export default ResultatsScreen;
