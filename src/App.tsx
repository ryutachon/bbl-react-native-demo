import { useEffect, useState } from 'react';
import { Text, Image, FlatList, TouchableOpacity, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { Float } from 'react-native/Libraries/Types/CodegenTypes';

import {useNavigation, createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Tutorial source: https://reactnative.dev/docs/network

type Product = {
  id: string;
  title: string;
  product_img: string; // product image filepath
  price: Float;
}

type ProductsResponse = {
  products: Product[];
}

function HomeScreen() {
    const [isLoading, setLoading] = useState(true);
    const [productData, setProductData] = useState<Product[]>([]);
    const navigation = useNavigation();
  
    async function getProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const json = (await response.json()) as ProductsResponse;
        setProductData(json.products);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  
    useEffect(() => {
      getProducts();
    }, []);

    return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <FlatList 
            data = {productData}
            keyExtractor={({id}) => id}
            renderItem={({item}) => (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Product')}>
                <Text>
                  {item.title}, {item.price}
                </Text>
                <Image source={{uri: item.product_img}}/>
              </TouchableOpacity>
            )}
          />
  
        </SafeAreaView>
      </ThemedView>
    );
}

function ProductScreen() {
  return (
    <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <Text></Text>
  
        </SafeAreaView>
      </ThemedView>
  )
}

const RootStack = createNativeStackNavigator({
  screens: {
    Home: HomeScreen,
    Product: ProductScreen,
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
