import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { RootStackParamList, HomeStackParamList } from '../navigation/types';
import Icon from 'react-native-vector-icons/FontAwesome';
import { CompositeNavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

interface Product {
  id: string;
  name: string;
  price: string;
  images: string[];
  description: string;
  isFavorite: boolean;
}

type HomeScreenNavigationProp = CompositeNavigationProp<
  DrawerNavigationProp<RootStackParamList, 'Main'>,
  NativeStackNavigationProp<HomeStackParamList>
>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

const dummyProducts: Product[] = [
  {
    id: '1',
    name: 'Product 1',
    price: '$10',
    images: [
      'https://picsum.photos/id/10/200/300',
      'https://picsum.photos/id/11/200/300',
      'https://picsum.photos/id/12/200/300',
    ],
    description:
      'This is a detailed description for Product 1. It is a very good product and you should buy it.',
    isFavorite: false,
  },
  {
    id: '2',
    name: 'Product 2',
    price: '$20',
    images: [
      'https://picsum.photos/id/13/200/300',
      'https://picsum.photos/id/14/200/300',
      'https://picsum.photos/id/15/200/300',
    ],
    description:
      'This is a detailed description for Product 2. It is also a very good product and you should buy it.',
    isFavorite: true,
  },
  {
    id: '3',
    name: 'Product 3',
    price: '$30',
    images: [
      'https://picsum.photos/id/16/200/300',
      'https://picsum.photos/id/17/200/300',
      'https://picsum.photos/id/18/200/300',
    ],
    description:
      'This is a detailed description for Product 3. It is a fantastic product and highly recommended.',
    isFavorite: false,
  },
  {
    id: '4',
    name: 'Product 4',
    price: '$40',
    images: [
      'https://picsum.photos/id/19/200/300',
      'https://picsum.photos/id/20/200/300',
      'https://picsum.photos/id/21/200/300',
    ],
    description:
      'This is a detailed description for Product 4. A must-have item for everyone.',
    isFavorite: true,
  },
  {
    id: '5',
    name: 'Product 5',
    price: '$50',
    images: [
      'https://picsum.photos/id/22/200/300',
      'https://picsum.photos/id/23/200/300',
      'https://picsum.photos/id/24/200/300',
    ],
    description:
      'This is a detailed description for Product 5. Excellent quality and great value.',
    isFavorite: false,
  },
  {
    id: '6',
    name: 'Product 6',
    price: '$60',
    images: [
      'https://picsum.photos/id/25/200/300',
      'https://picsum.photos/id/26/200/300',
      'https://picsum.photos/id/27/200/300',
    ],
    description:
      'This is a detailed description for Product 6. You wont regret buying this.',
    isFavorite: true,
  },
];

const dummySliderImages = [
  'https://fastly.picsum.photos/id/21/3008/2008.jpg?hmac=T8DSVNvP-QldCew7WD4jj_S3mWwxZPqdF0CNPksSko4',
  'https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I',
  'https://fastly.picsum.photos/id/7/4728/3168.jpg?hmac=c5B5tfYFM9blHHMhuu4UKmhnbZoJqrzNOP9xjkV4w3o',
];

const Home: React.FC<Props> = ({ navigation }) => {
  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.productContainer}
      onPress={() =>
        navigation.navigate('ProductDetails', { productId: item.id })
      }
    >
      <Image source={{ uri: item.images[0] }} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price}</Text>
      <TouchableOpacity style={styles.viewDetailsButton}>
        <Text style={styles.viewDetailsButtonText}>View Details</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Icon name="bars" size={30} color="rgba(2, 0, 0, 1)" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Home</Text>
      </View>

      <ScrollView>
        <View style={styles.sliderContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
          >
            {dummySliderImages.map((image, index) => (
              <Image
                key={index}
                source={{ uri: image }}
                style={styles.sliderImage}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.filterContainer}>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterButtonText}>Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterButtonText}>Sort</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={dummyProducts}
          renderItem={renderProduct}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.productList}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
  },
  menuButton: {
    // Removed as we are using icon
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
  },
  sliderContainer: {
    height: 200,
    marginTop: 10,
  },
  sliderImage: {
    width: width,
    height: 200,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
  },
  filterButton: {
    padding: 10,
    backgroundColor: '#f4f4f4',
    borderRadius: 5,
  },
  filterButtonText: {
    fontSize: 16,
  },
  productList: {
    paddingHorizontal: 5,
  },
  productContainer: {
    flex: 0.5,
    margin: 5,
    padding: 10,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: '#fff',
  },
  productImage: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  productPrice: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 10,
  },
  viewDetailsButton: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
  },
  viewDetailsButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
});

export default Home;
