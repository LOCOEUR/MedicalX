import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as Print from 'expo-print';
import QRCode from 'react-native-qrcode-svg';
import { useNavigation } from '@react-navigation/native'; 
import { Ionicons } from '@expo/vector-icons';

const OrdonnanceScreen = () => {
    const navigation = useNavigation();
  // Exemple de données d'ordonnances (chaque ordonnance peut avoir plusieurs médicaments)
  const [prescriptions] = useState([
    {
      id: 'ORD-002',
      date: '15/10/2025',
      medicaments: [
        {
          nom: 'Amoxicilline 500 mg',
          posologie: '1 comprimé 3x/j pendant 7 jours',
          duree: '21 cp',
          indication: 'Infection ORL',
        },
        {
          nom: 'Doliprane 500 mg',
          posologie: '1 cp toutes les 6h si fièvre',
          duree: 'Boîte 16 cp',
          indication: 'Fièvre',
        },
        {
          nom: 'Ibuprofène 200 mg',
          posologie: '1 cp 3x/j pendant 5 jours',
          duree: '15 cp',
          indication: 'Douleur légère à modérée',
        },
      ],
      statut: 'Expirée',
      medecin: 'Dr. Dupont',
      numero: 'MED-4587',
      qrValue: 'https://example.com/verify?doc=ORD-002',
    },
    {
      id: 'ORD-001',
      date: '01/09/2025',
      medicaments: [
        {
          nom: 'Paracétamol 500 mg',
          posologie: '1–2 cp si douleur, max 3g/j',
          duree: 'Boîte 24 cp',
          indication: 'Douleurs post-op.',
        },
      ],
      statut: 'Active',
      medecin: 'Dr. Dupont',
      numero: 'MED-4587',
      qrValue: 'https://example.com/verify?doc=ORD-001',
    },
  ]);

  // Fonction de génération de PDF
  const generatePDF = async (prescription) => {
    const medicamentsHTML = prescription.medicaments
      .map(
        (m) => `
          <tr><th>Médicament</th><td>${m.nom}</td></tr>
          <tr><th>Posologie</th><td>${m.posologie}</td></tr>
          <tr><th>Durée</th><td>${m.duree}</td></tr>
          <tr><th>Indication</th><td>${m.indication}</td></tr>
          <tr><td colspan="2" style="background:#eee;"></td></tr>
        `
      )
      .join('');

    const htmlContent = `
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { display: flex; justify-content: space-between; }
          .cabinet { font-size: 16px; }
          .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          .stamp { margin-top: 20px; display: flex; justify-content: space-between; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="cabinet">
            <div><strong>${prescription.medecin}</strong></div>
            <div>Cabinet Médical Dupont</div>
            <div>12 rue de la Santé, 75000 Paris</div>
            <div>Tél: 01 23 45 67 89</div>
          </div>
          <div class="meta">
            <div>Date d'impression: ${new Date().toLocaleDateString()}</div>
            <div>Document: Ordonnance n° ${prescription.id}</div>
          </div>
        </div>

        <h2>Ordonnance</h2>
        <table class="table">
          <tr><th>Date</th><td>${prescription.date}</td></tr>
          ${medicamentsHTML}
          <tr><th>Statut</th><td>${prescription.statut}</td></tr>
          <tr><th>ID Médecin</th><td>${prescription.numero}</td></tr>
        </table>

        <div class="stamp">
          <div>Cachet du médecin (signature + date)</div>
          <div><img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(
            prescription.qrValue
          )}" /></div>
        </div>
      </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({
      html: htmlContent,
      base64: false,
    });

    const fileUri =
      FileSystem.documentDirectory + `ordonnance_${prescription.id}.pdf`;

    await FileSystem.moveAsync({
      from: uri,
      to: fileUri,
    });

    alert(`Ordonnance ${prescription.id} téléchargée !`);
  };

  // Interface de la liste des ordonnances
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate("Accueil")}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.title}>Historique des ordonnances</Text>
      </View>

      {prescriptions.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.date}>{item.date}</Text>

              {item.medicaments.map((m, index) => (
                <View key={index} style={{ marginBottom: 8 }}>
                  <Text style={styles.medicament}>{m.nom}</Text>
                  <Text>Posologie : {m.posologie}</Text>
                  <Text>Durée : {m.duree}</Text>
                  <Text>Indication : {m.indication}</Text>
                </View>
              ))}

              <Text>Statut : {item.statut}</Text>
              <Text>Médecin : {item.medecin}</Text>
              <Text>ID Médecin : {item.numero}</Text>
              <Text>ID Ordonnance : {item.id}</Text>
            </View>

            <View style={styles.rightCol}>
              <QRCode value={item.qrValue} size={70} />
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={() => generatePDF(item)}
              >
                <Ionicons name="download-outline" size={28} color="#007bff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    marginTop: 27,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    marginTop: 7,
    marginLeft: 27,
  },
  card: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    fontWeight: 'bold',
    color: '#333',
  },
  medicament: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  rightCol: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  downloadButton: {
    marginTop: 10,
  },
});

export default OrdonnanceScreen;
