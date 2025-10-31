import React, { useState, useEffect } from 'react';
import { 
  View, 
  TouchableOpacity, 
  Text, 
  Image, 
  StyleSheet, 
  TextInput, 
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Audio } from 'expo-av';
import EmojiPicker from 'emoji-picker-react';
import { useNavigation } from '@react-navigation/native';
import { GiftedChat, InputToolbar } from 'react-native-gifted-chat';

export default function EcranChat() {
  const navigation = useNavigation();
  const [messages, setMessages] = useState([]);
  const [texteSaisi, setTexteSaisi] = useState('');
  const [enregistrement, setEnregistrement] = useState(null);
  const [afficherEmojiPicker, setAfficherEmojiPicker] = useState(false);

  // Message d'accueil
  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: 'Bonjour 👋, comment puis-je vous aider aujourd’hui ?',
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'Dr Dupont',
          avatar: 'https://i.pravatar.cc/150?img=12',
        },
      },
    ]);
  }, []);

  // Envoyer un message texte
  const envoyerMessage = () => {
    if (texteSaisi.trim().length === 0) return;

    const nouveauMessage = {
      _id: Math.random().toString(),
      text: texteSaisi,
      createdAt: new Date(),
      user: { _id: 1 },
    };

    setMessages(prev => GiftedChat.append(prev, [nouveauMessage]));
    setTexteSaisi('');
  };

  // Choisir une image
  const choisirImage = async () => {
    const resultat = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!resultat.canceled) {
      const nouveauMessage = {
        _id: Math.random().toString(),
        createdAt: new Date(),
        user: { _id: 1 },
        image: resultat.assets[0].uri,
      };
      setMessages(prev => GiftedChat.append(prev, [nouveauMessage]));
    }
  };

  // Démarrer un enregistrement audio
  const demarrerEnregistrement = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') return;

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setEnregistrement(recording);
    } catch (err) {
      console.error('Erreur lors de l\'enregistrement :', err);
    }
  };

  // Arrêter l'enregistrement audio
  const stopperEnregistrement = async () => {
    try {
      await enregistrement.stopAndUnloadAsync();
      const uriAudio = enregistrement.getURI();

      const nouveauMessage = {
        _id: Math.random().toString(),
        createdAt: new Date(),
        user: { _id: 1 },
        audio: uriAudio,
        text: '🎧 Note vocale',
      };

      setMessages(prev => GiftedChat.append(prev, [nouveauMessage]));
      setEnregistrement(null);
    } catch (err) {
      console.error('Erreur lors de l\'arrêt de l\'enregistrement :', err);
    }
  };

  // Ajouter un emoji
  const ajouterEmoji = (emojiObj) => {
    setTexteSaisi(prev => prev + emojiObj.emoji);
  };

  // Custom InputToolbar
  const renderInputToolbar = (props) => (
    <View style={styles.conteneurInput}>
      <TouchableOpacity onPress={choisirImage} style={styles.boutonIcone}>
        <Ionicons name="image-outline" size={26} color="#444" />
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={enregistrement ? stopperEnregistrement : demarrerEnregistrement} 
        style={styles.boutonIcone}
      >
        <Ionicons
          name={enregistrement ? 'stop-circle' : 'mic-outline'}
          size={26}
          color={enregistrement ? 'red' : '#444'}
        />
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={() => setAfficherEmojiPicker(!afficherEmojiPicker)} 
        style={styles.boutonIcone}
      >
        <Ionicons name="happy-outline" size={26} color="#444" />
      </TouchableOpacity>

      <TextInput
        style={styles.inputTexte}
        placeholder="Message"
        value={texteSaisi}
        onChangeText={setTexteSaisi}
      />

      <TouchableOpacity onPress={envoyerMessage} style={styles.boutonEnvoyer}>
        <Ionicons name="arrow-up-circle" size={36} color="#0e095eff" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      
      {/* 🔹 EN-TÊTE */}
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.navigate('ListeDoctor')} 
          style={styles.boutonRetour}
        >
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        <View style={styles.infoDocteur}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.nomDocteur}>Dr Dupont</Text>
            <Text style={styles.statutDocteur}>En ligne 🟢</Text>
          </View>
        </View>

        <TouchableOpacity>
          <Ionicons name="call-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* 🔹 Chat */}
      <GiftedChat
        messages={messages}
        user={{ _id: 1 }}
        renderAvatar={null}
        renderUsernameOnMessage={false}
        renderInputToolbar={renderInputToolbar}
      />

      {/* 🔹 EmojiPicker */}
      {afficherEmojiPicker && (
        <View style={styles.emojiPicker}>
          <EmojiPicker onEmojiClick={ajouterEmoji} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8fb' },

  // 🔹 EN-TÊTE
  header: {
    backgroundColor: '#0e095eff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 15,
    elevation: 4,
    marginTop: Platform.OS === 'ios' ? 50 : 30,
  },
  boutonRetour: { padding: 5 },
  infoDocteur: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
  },
  avatar: { width: 42, height: 42, borderRadius: 21, marginRight: 10, borderWidth: 2, borderColor: '#fff' },
  nomDocteur: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  statutDocteur: { color: '#e3f2fd', fontSize: 13 },

  // 🔹 InputToolbar
  conteneurInput: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 25,
    elevation: 3,
  },
  boutonIcone: { marginHorizontal: 4 },
  inputTexte: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  boutonEnvoyer: { marginLeft: 4 },

  // 🔹 EmojiPicker
  emojiPicker: {
    height: 240,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
});
