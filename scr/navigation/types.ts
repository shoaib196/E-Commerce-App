export type AuthStackParamList = {
  Splash: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  OTPVerification: undefined;
  ResetPassword: undefined;
  SignUp: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  ProductDetails: { productId: string };
  Cart: undefined;
  Wishlist: undefined;
  ShippingDetailsScreen: undefined;
  PaymentScreen: undefined;
};

export type RootDrawerParamList = {
  HomeStack: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};