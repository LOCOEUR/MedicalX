import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import RendezVousScreen from './screens/RendezVousScreen';
import CustomDrawer from './components/CustomDrawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import DoctorDetailsScreen from "./screens/DoctorDetailsScreen";
import OrdonnanceScreen from "./screens/OrdonnanceScreen";
import NotificationScreen from './components/NotificationScreen';
import ConversationsListScreen from './components/ConversationsListScreen';
import ChatScreen from './components/ChatScreen';
import ResultatsScreen from './components/ResultatsScreen';


const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Inscription"
          drawerContent={(props) => <CustomDrawer {...props} />}
          screenOptions={{
          headerShown: false,  // CACHER le header sur tous les écrans
        }}
        >
          <Drawer.Screen name="DoctorDetails" component={DoctorDetailsScreen}/>
          <Drawer.Screen name="Ordonnance" component={OrdonnanceScreen}/>
          <Drawer.Screen name="Résultat" component={ResultatsScreen}/>
          <Drawer.Screen name="ListeDoctor" component={ConversationsListScreen}/>
          <Drawer.Screen name="Messages" component={ChatScreen}/>
          <Drawer.Screen name="RendezVous" component={RendezVousScreen} />
          <Drawer.Screen name="Inscription" component={SignupScreen} />
          <Drawer.Screen name="Connexion" component={LoginScreen} />
          <Drawer.Screen name="Notification" component={NotificationScreen} />
          <Drawer.Screen name="Accueil" component={HomeScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
