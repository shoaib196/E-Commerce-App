import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { HomeStackParamList } from '../navigation/types';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');

interface Product {
  id: string;
  name: string;
  price: string;
  images: string[];
  description: string;
  isFavorite: boolean;
}

type ProductDetailsScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'ProductDetails'
>;

type ProductDetailsScreenRouteProp = RouteProp<
  HomeStackParamList,
  'ProductDetails'
>;

type Props = {
  navigation: ProductDetailsScreenNavigationProp;
  route: ProductDetailsScreenRouteProp;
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

const ProductDetails: React.FC<Props> = ({ route, navigation }) => {
  const { productId } = route.params;
  const [product, setProduct] = useState<Product | undefined>(
    dummyProducts.find(p => p.id === productId),
  );
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Product not found!</Text>
      </SafeAreaView>
    );
  }

  const toggleFavorite = () => {
    setProduct(prevProduct =>
      prevProduct
        ? { ...prevProduct, isFavorite: !prevProduct.isFavorite }
        : undefined,
    );
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart({ id: product.id, name: product.name, price: product.price, image: product.images[0] }, quantity);
    }
  };

  const incrementQuantity = () => {
    setQuantity(prevQuantity => prevQuantity + 1);
  };

  const decrementQuantity = () => {
    setQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 1));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={styles.headerRightButtons}>
          <TouchableOpacity onPress={toggleFavorite} style={styles.favoriteButton}>
            <Icon
              name={product.isFavorite ? 'heart' : 'heart-o'}
              size={24}
              color={product.isFavorite ? 'red' : 'gray'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => (navigation as NativeStackNavigationProp<HomeStackParamList>).navigate('Cart')} style={styles.cartButton}>
            <Icon name="shopping-cart" size={24} color="#007BFF" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.detailsScrollView}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.imageCarousel}
        >
          {product.images.map((image, index) => (
            <Image
              key={index}
              source={{ uri: image }}
              style={styles.productImage}
            />
          ))}
        </ScrollView>

        <Text style={styles.productName}>{product.name}</Text>
        <View style={styles.priceQuantityContainer}>
          <Text style={styles.productPrice}>{product.price}</Text>
          <View style={styles.quantityStepper}>
            <TouchableOpacity onPress={decrementQuantity} style={styles.quantityButton}>
              <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity onPress={incrementQuantity} style={styles.quantityButton}>
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.productDescription}>{product.description}</Text>

        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
          <Text style={styles.addToCartButtonText}>Add to Cart</Text>
        </TouchableOpacity>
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
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
  },
  backButton: {
    fontSize: 18,
    color: '#007BFF',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteButton: {
    padding: 5,
    marginLeft: 10,
  },
  cartButton: {
    padding: 5,
    marginLeft: 10,
  },
  detailsScrollView: {
    padding: 20,
  },
  imageCarousel: {
    height: 250,
    marginBottom: 20,
  },
  productImage: {
    width: width - 40, // Adjusting for padding
    height: 250,
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  priceQuantityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  productPrice: {
    fontSize: 24,
    color: '#666666',
  },
  quantityStepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 5,
  },
  quantityButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f0f0f0',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantityText: {
    paddingHorizontal: 15,
    fontSize: 18,
  },
  productDescription: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },
  addToCartButton: {
    backgroundColor: '#28A745',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addToCartButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProductDetails;