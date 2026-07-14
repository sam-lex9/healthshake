import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  PhoneLogin: undefined;
  Main: undefined;
  RequestDetail: { id: string };
  Chat: { requestId: string; withId?: string; withName?: string };
  ActiveRequest: { requestId: string };
  Rate: { requestId: string };
  MyRequests: undefined;
  MyHelps: undefined;
  Settings: undefined;
  HelpSupport: undefined;
  EditProfile: undefined;
  Verification: undefined;
  HelperDashboard: undefined;
  Terms: undefined;
  Privacy: undefined;
  Admin: undefined;
};

export type RootScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;
