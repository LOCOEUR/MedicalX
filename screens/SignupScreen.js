import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Dimensions,
  Image,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

const { height } = Dimensions.get("window");


export default function SignUpScreen({ navigation }) {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const handleSignup = () => {
    navigation.navigate('Accueil', { user: nom });
  };

  return (
    <View style={styles.container}>
      {/* IMAGE DU HAUT */}
      <View style={styles.imageWrapper}>
        <ImageBackground
          source={require("../assets/zsl.jpg")}
          style={styles.imageTop}
          imageStyle={styles.imageStyle}
        >
          {/* fond violet qui remonte */}
          <View style={styles.overlay} />
        </ImageBackground>
      </View>

      {/* FORMULAIRE */}
      <View style={styles.formContainer}>
        <Text style={styles.title}>Inscription</Text>

        <TextInput
          placeholder="Prenom"
          placeholderTextColor="#bfbfbf"
          value={prenom}
          onChangeText={setPrenom}
          style={styles.input}
        />
        <TextInput
          placeholder="Nom"
          placeholderTextColor="#bfbfbf"
          value={nom}
          onChangeText={setNom}
          style={styles.input}
        />
        <TextInput
          placeholder="Email"
          placeholderTextColor="#bfbfbf"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSignup}
        >
          <Text style={styles.buttonText}>S'inscrire</Text>
        </TouchableOpacity>

        <Text style={styles.loginText}>
          déjà inscrits ? <Text style={styles.link} onPress={() => navigation.navigate("Connexion")}>Connectez-vous</Text>
        </Text>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>ou</Text>
          <View style={styles.line} />
        </View>

        {/* ICONES SOCIALES */}
        <View style={styles.socialContainer}>
          {/* Google multicolore */}
          <TouchableOpacity
            style={[styles.circle, { backgroundColor: "#fff" }]}
            onPress={() => alert("Connexion avec Google")}
          >
            <Image source={require("../assets/g.png")} style={styles.googleIcon} />
          </TouchableOpacity>

          {/* Facebook */}
          <TouchableOpacity
            style={[styles.circle, { backgroundColor: "#fff" }]}
            onPress={() => alert("Connexion avec Facebook")}
          >
            <FontAwesome name="facebook" size={28} color="#1877F2" />
          </TouchableOpacity>

          {/* Twitter (remplace Apple) */}
          <TouchableOpacity
            style={[styles.circle, { backgroundColor: "#fff" }]}
            onPress={() => alert("Connexion avec X / Twitter")}
          >
            <FontAwesome name="twitter" size={28} color="#1DA1F2" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// 🎨 STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#19005F",
  },
  imageWrapper: {
    width: "100%",
    height: height * 0.30,
    overflow: "hidden",
  },
  imageTop: {
    flex: 1,
    justifyContent: "flex-end",
  },
  
  overlay: {
    position: "absolute",
    bottom: -45, // effet de chevauchement plus visible
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: "#19005F",
    borderTopLeftRadius: 45,
    borderTopRightRadius: 45,
  },
  formContainer: {
    flex: 1,
    backgroundColor: "#19005F",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 9,
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
  },
  input: {
    width: "100%",
    backgroundColor: "#E6E6E6",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 15,
  },
  button: {
    width: "100%",
    backgroundColor: "#5CB7F2",
    paddingVertical: 14,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  loginText: {
    color: "#ccc",
    marginTop: 15,
  },
  link: {
    color: "#5CB7F2",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
    width: "80%",
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#aaa",
  },
  orText: {
    color: "#fff",
    marginHorizontal: 10,
    fontWeight: "600",
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  circle: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  googleIcon: {
    width: 33,
    height: 33,
  },
});
