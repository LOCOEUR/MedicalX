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

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      navigation.navigate("Accueil", { user: email });
    } else {
      alert("Veuillez remplir tous les champs");
    }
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
          <View style={styles.overlay} />
        </ImageBackground>
      </View>

      {/* FORMULAIRE */}
      <View style={styles.formContainer}>
        <Text style={styles.title}>Connexion</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#bfbfbf"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Mot de passe"
          placeholderTextColor="#bfbfbf"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.forgotContainer}
          onPress={() => alert("Fonctionnalité à venir")}
        >
          <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Se connecter</Text>
        </TouchableOpacity>

        <Text style={styles.signupText}>
          Pas encore inscrit ?
          <Text
            style={styles.link}
            onPress={() => navigation.navigate("Inscription")}
          >
            Créez un compte
          </Text>
        </Text>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>ou</Text>
          <View style={styles.line} />
        </View>

        {/* ICONES SOCIALES */}
        <View style={styles.socialContainer}>
          <TouchableOpacity
            style={[styles.circle, { backgroundColor: "#fff" }]}
            onPress={() => alert("Connexion avec Google")}
          >
            <Image source={require("../assets/g.png")} style={styles.googleIcon} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.circle, { backgroundColor: "#fff" }]}
            onPress={() => alert("Connexion avec Facebook")}
          >
            <FontAwesome name="facebook" size={28} color="#1877F2" />
          </TouchableOpacity>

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
    bottom: -45,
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
  forgotContainer: {
    alignSelf: "flex-end",
    marginBottom: 10,
  },
  forgotText: {
    color: "#5CB7F2",
    fontSize: 14,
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
  signupText: {
    color: "#ccc",
    marginTop: 15,
  },
  link: {
    color: "#5CB7F2",
    fontWeight: "600",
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
