import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Dimensions,
  TextInput as RNTextInput, // Import standard TextInput as RNTextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput, Button, Appbar } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/types';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

type PaymentScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'PaymentScreen'
>;

type Props = {
  navigation: PaymentScreenNavigationProp;
};

const PaymentScreen: React.FC<Props> = ({ navigation }) => {
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const [errors, setErrors] = useState<{
    cardholderName?: string;
    cardNumber?: string;
    expiryDate?: string;
    cvv?: string;
  }>({});

  const rotate = useSharedValue(0);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = withSpring(rotate.value, { damping: 10, stiffness: 100 });
    return {
      transform: [{ rotateY: `${rotateY}deg` }],
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = withSpring(rotate.value + 180, {
      damping: 10,
      stiffness: 100,
    });
    return {
      transform: [{ rotateY: `${rotateY}deg` }],
    };
  });

  const flipCard = () => {
    rotate.value = rotate.value === 0 ? 180 : 0;
  };

  const handleCardNumberChange = (text: string) => {
    let formattedText = text.replace(/\D/g, ''); // Remove non-digits
    if (formattedText.length > 16) {
      formattedText = formattedText.substring(0, 16);
    }
    formattedText = formattedText.replace(/(\d{4})(?=\d)/g, '$1 '); // Add space every 4 digits
    setCardNumber(formattedText);
  };

  const handleExpiryDateChange = (text: string) => {
    // let formattedText = text.replace(/\D/g, '');
    // if (formattedText.length > 2) {
    //   formattedText =
    //     formattedText.slice(0, 2) + '/' + formattedText.slice(2, 4);
    // }
    setExpiryDate(text);
  };

  const validateForm = () => {
    let newErrors: typeof errors = {};
    if (!cardholderName)
      newErrors.cardholderName = 'Cardholder Name is required';
    if (!cardNumber || cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Card Number must be 16 digits';
    }
    if (!expiryDate || !/^\d{2}\/\d{2}$/.test(expiryDate)) {
      newErrors.expiryDate = 'Expiry Date must be in MM/YY format';
    }
    if (!cvv || cvv.length !== 3) {
      newErrors.cvv = 'CVV must be 3 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayNow = () => {
    if (validateForm()) {
      Alert.alert('Success', 'Payment processed successfully!');
      navigation.goBack();
    }
  };

  const renderCreditCard = () => {
    return (
      <View style={styles.cardContainer}>
        <Animated.View
          style={[
            styles.creditCard,
            styles.creditCardFront,
            frontAnimatedStyle,
          ]}
        >
          <LinearGradient
            colors={['#4c669f', '#3b5998', '#192f6a']}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.cardHeader}>
              <Icon name="wifi" size={24} color="#fff" />
              <Icon name="cc-visa" size={36} color="#fff" />
            </View>
            <Text style={styles.cardNumber}>
              {cardNumber || '#### #### #### ####'}
            </Text>
            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardLabel}>Card Holder</Text>
                <Text style={styles.cardText}>
                  {cardholderName || 'YOUR NAME'}
                </Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>Expires</Text>
                <Text style={styles.cardText}>{expiryDate || 'MMYY'}</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>
        <Animated.View
          style={[styles.creditCard, styles.creditCardBack, backAnimatedStyle]}
        >
          <LinearGradient
            colors={['#4c669f', '#3b5998', '#192f6a']}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.cardBackStripe} />
            <View style={styles.cardBackCVVContainer}>
              <Text style={styles.cardLabel}>CVV</Text>
              <Text style={styles.cardBackCVV}>
                {cvv.replace(/\d/g, '•') || '•••'}
              </Text>
            </View>
            <Icon
              name="cc-visa"
              size={36}
              color="#fff"
              style={styles.cardBackLogo}
            />
          </LinearGradient>
        </Animated.View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header style={styles.appbarHeader}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Payment Details" />
      </Appbar.Header>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingContainer}
      >
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          {renderCreditCard()}

          <TextInput
            label="Cardholder Name"
            value={cardholderName}
            onChangeText={setCardholderName}
            mode="outlined"
            style={styles.input}
            error={!!errors.cardholderName}
          />
          {errors.cardholderName && (
            <Text style={styles.errorText}>{errors.cardholderName}</Text>
          )}

          <TextInput
            label="Card Number"
            value={cardNumber}
            onChangeText={handleCardNumberChange}
            mode="outlined"
            style={styles.input}
            keyboardType="numeric"
            maxLength={19} // 16 digits + 3 spaces
            error={!!errors.cardNumber}
          />
          {errors.cardNumber && (
            <Text style={styles.errorText}>{errors.cardNumber}</Text>
          )}

          <View style={styles.expiryCvvContainer}>
            <RNTextInput // Using standard RNTextInput
              placeholder="Expiry Date (MMYY)"
              value={expiryDate}
              onChangeText={handleExpiryDateChange}
              style={[styles.input, styles.expiryInput, styles.rnTextInput]}
              keyboardType="numeric"
              maxLength={4} // MMYY
            />
            <RNTextInput // Using standard RNTextInput
              placeholder="CVV"
              value={cvv}
              onChangeText={setCvv}
              style={[styles.input, styles.cvvInput, styles.rnTextInput]}
              keyboardType="numeric"
              maxLength={3}
              secureTextEntry
              onFocus={flipCard}
              onBlur={flipCard}
            />
          </View>
          {(errors.expiryDate || errors.cvv) && (
            <Text style={styles.errorText}>
              {errors.expiryDate || errors.cvv}
            </Text>
          )}

          <Button
            mode="contained"
            onPress={handlePayNow}
            style={styles.button}
            labelStyle={styles.buttonLabel}
          >
            Pay Now
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  appbarHeader: {
    backgroundColor: '#FFFFFF',
    height: 56, // Adjusted height
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  scrollViewContent: {
    padding: 20,
  },
  cardContainer: {
    width: '100%',
    height: width * 0.6, // Responsive height
    marginBottom: 30,
    position: 'relative',
  },
  creditCard: {
    width: '100%',
    height: '100%', // Adjusted from 200%
    borderRadius: 15,
    position: 'absolute',
    backfaceVisibility: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  creditCardFront: {
    zIndex: 1,
  },
  creditCardBack: {
    zIndex: 0,
  },
  gradient: {
    flex: 1,
    borderRadius: 15,
    padding: 15, // Adjusted padding
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardNumber: {
    color: '#fff',
    fontSize: 22, // Adjusted font size
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardBackStripe: {
    backgroundColor: '#000',
    height: 50,
    width: '120%',
    position: 'absolute',
    top: 30,
    left: -20,
  },
  cardBackCVVContainer: {
    alignSelf: 'flex-end',
    marginTop: 80,
    marginRight: 20,
  },
  cardBackCVV: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  cardBackLogo: {
    alignSelf: 'flex-end',
    marginTop: 20,
  },
  input: {
    marginBottom: 15, // Added vertical spacing
  },
  rnTextInput: {
    height: 50,
    borderColor: '#CCCCCC',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
  },
  expiryCvvContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  expiryInput: {
    flex: 1,
    marginRight: 10,
  },
  cvvInput: {
    flex: 1,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
    marginTop: -5,
  },
  button: {
    marginTop: 20,
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 18,
  },
});

export default PaymentScreen;
