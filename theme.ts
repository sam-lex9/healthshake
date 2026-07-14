import React from 'react';
import * as Linking from 'expo-linking';
import { LinkingOptions, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import MainTabs from './MainTabs';
import RequestDetailScreen from '../screens/RequestDetailScreen';
import ChatScreen from '../screens/ChatScreen';
import ActiveRequestScreen from '../screens/ActiveRequestScreen';
import RateScreen from '../screens/RateScreen';
import MyRequestsScreen from '../screens/MyRequestsScreen';
import MyHelpsScreen from '../screens/MyHelpsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import VerificationScreen from '../screens/VerificationScreen';
import HelperDashboardScreen from '../screens/HelperDashboardScreen';
import TermsScreen from '../screens/TermsScreen';
import PrivacyScreen from '../screens/PrivacyScreen';
import PhoneLoginScreen from '../screens/PhoneLoginScreen';
import AdminScreen from '../screens/AdminScreen';
import { useApp } from '../data/store';

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      Splash: 'splash',
      Onboarding: 'onboarding',
      Login: 'login',
      Main: {
        screens: {
          Home: 'home',
          ChatsTab: 'chats',
          Post: 'post',
          Notifications: 'notifications',
          Profile: 'profile',
        },
      },
      RequestDetail: 'request/:id',
      Chat: 'chat/:requestId',
      ActiveRequest: 'active/:requestId',
      Rate: 'rate/:requestId',
      MyRequests: 'my-requests',
      MyHelps: 'my-helps',
      Settings: 'settings',
      HelpSupport: 'support',
      EditProfile: 'edit-profile',
      Verification: 'verification',
      HelperDashboard: 'helper',
    },
  },
};

export default function RootNavigator() {
  const { ready, user } = useApp();

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={!ready ? 'Splash' : !user ? 'Login' : 'Main'}
      >
        {!ready ? (
          <Stack.Screen name="Splash" component={SplashScreen} />
        ) : !user ? (
          // Not authenticated — real login required, no bypass.
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="PhoneLogin" component={PhoneLoginScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Terms" component={TermsScreen} />
            <Stack.Screen name="Privacy" component={PrivacyScreen} />
          </>
        ) : (
          // Authenticated app.
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="RequestDetail" component={RequestDetailScreen} />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="ActiveRequest" component={ActiveRequestScreen} />
            <Stack.Screen name="Rate" component={RateScreen} />
            <Stack.Screen name="MyRequests" component={MyRequestsScreen} />
            <Stack.Screen name="MyHelps" component={MyHelpsScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="Verification" component={VerificationScreen} />
            <Stack.Screen name="HelperDashboard" component={HelperDashboardScreen} />
            <Stack.Screen name="Terms" component={TermsScreen} />
            <Stack.Screen name="Privacy" component={PrivacyScreen} />
            <Stack.Screen name="Admin" component={AdminScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
