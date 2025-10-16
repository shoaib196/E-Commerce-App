import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput, Button, Appbar } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/types';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type ShippingDetailsScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'ShippingPayment'
>;

type Props = {
  navigation: ShippingDetailsScreenNavigationProp;
};

const ShippingDetailsScreen: React.FC<Props> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [stateProvince, setStateProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  const [errors, setErrors] = useState<{
    fullName?: string;
    phoneNumber?: string;
    addressLine1?: string;
    city?: string;
    stateProvince?: string;
    postalCode?: string;
    country?: string;
  }>({});

  const validateForm = () => {
    let newErrors: typeof errors = {};
    if (!fullName) newErrors.fullName = 'Full Name is required';
    if (!phoneNumber) newErrors.phoneNumber = 'Phone Number is required';
    if (!addressLine1) newErrors.addressLine1 = 'Address Line 1 is required';
    if (!city) newErrors.city = 'City is required';
    if (!stateProvince) newErrors.stateProvince = 'State/Province is required';
    if (!postalCode) newErrors.postalCode = 'Postal Code is required';
    if (!country) newErrors.country = 'Country is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinueToPayment = () => {
    if (validateForm()) {
      navigation.navigate('PaymentScreen');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header style={styles.appbarHeader}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Shipping Details" />
      </Appbar.Header>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingContainer}
      >
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <TextInput
            label="Full Name"
            value={fullName}
            onChangeText={setFullName}
            mode="outlined"
            style={styles.input}
            error={!!errors.fullName}
          />
          {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}

          <TextInput
            label="Phone Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            mode="outlined"
            style={styles.input}
            keyboardType="phone-pad"
            error={!!errors.phoneNumber}
          />
          {errors.phoneNumber && <Text style={styles.errorText}>{errors.phoneNumber}</Text>}

          <TextInput
            label="Address Line 1"
            value={addressLine1}
            onChangeText={setAddressLine1}
            mode="outlined"
            style={styles.input}
            error={!!errors.addressLine1}
          />
          {errors.addressLine1 && <Text style={styles.errorText}>{errors.addressLine1}</Text>}

          <TextInput
            label="Address Line 2 (Optional)"
            value={addressLine2}
            onChangeText={setAddressLine2}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="City"
            value={city}
            onChangeText={setCity}
            mode="outlined"
            style={styles.input}
            error={!!errors.city}
          />
          {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}

          <TextInput
            label="State / Province"
            value={stateProvince}
            onChangeText={setStateProvince}
            mode="outlined"
            style={styles.input}
            error={!!errors.stateProvince}
          />
          {errors.stateProvince && <Text style={styles.errorText}>{errors.stateProvince}</Text>}

          <TextInput
            label="Postal Code"
            value={postalCode}
            onChangeText={setPostalCode}
            mode="outlined"
            style={styles.input}
            keyboardType="number-pad"
            error={!!errors.postalCode}
          />
          {errors.postalCode && <Text style={styles.errorText}>{errors.postalCode}</Text>}

          <TextInput
            label="Country"
            value={country}
            onChangeText={setCountry}
            mode="outlined"
            style={styles.input}
            error={!!errors.country}
          />
          {errors.country && <Text style={styles.errorText}>{errors.country}</Text>}

          <Button
            mode="contained"
            onPress={handleContinueToPayment}
            style={styles.button}
            labelStyle={styles.buttonLabel}
          >
            Continue to Payment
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
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  scrollViewContent: {
    padding: 20,
  },
  input: {
    marginBottom: 10,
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

export default ShippingDetailsScreen;