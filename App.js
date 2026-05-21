import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const destinationsData = [
  {
    id: '1',
    name: 'Bali Beach',
    location: 'Bali, Indonesia',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500',
    description: 'Beautiful tropical beach with stunning sunset views.',
  },
  {
    id: '2',
    name: 'Tokyo City',
    location: 'Tokyo, Japan',
    price: '$250',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500', 
    description: 'Modern city with amazing culture and food.',
  },
  {
    id: '3',
    name: 'Paris',
    location: 'France',
    price: '$300',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500',
    description: 'Romantic city with iconic Eiffel Tower.',
  },
  {
    id: '4',
    name: 'Swiss Alps',
    location: 'Switzerland',
    price: '$400',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500',
    description: 'Snow mountains and breathtaking scenery.',
  },
  {
    id: '5',
    name: 'Santorini',
    location: 'Greece',
    price: '$280',
    image: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=500',
    description: 'White-blue buildings and sea view.',
  },
  {
    id: '6',
    name: 'New York',
    location: 'USA',
    price: '$350',
    image: 'https://images.unsplash.com/photo-1496588152823-86ff7695e68f?w=500',
    description: 'The city that never sleeps.',
  },
  {
    id: '7',
    name: 'Seoul',
    location: 'South Korea',
    price: '$220',
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=500',
    description: 'K-culture and delicious street food.',
  },
  {
    id: '8',
    name: 'Dubai',
    location: 'UAE',
    price: '$500',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500',
    description: 'Luxury city with futuristic architecture.',
  },
];

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Destinations</Text>
      <FlatList
        data={destinationsData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { destination: item })}
          >
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardLocation}>{item.location}</Text>
              <Text style={styles.cardPrice}>{item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

function DetailScreen({ route }) {
  const { destination } = route.params;
  return (
    <ScrollView style={styles.detailContainer}>
      <Image source={{ uri: destination.image }} style={styles.detailImage} />
      <View style={styles.detailContent}>
        <Text style={styles.detailTitle}>{destination.name}</Text>
        <Text style={styles.detailLocation}>{destination.location}</Text>
        <Text style={styles.detailPrice}>{destination.price}</Text>
        <Text style={styles.detailDescription}>{destination.description}</Text>
      </View>
    </ScrollView>
  );
}

function SearchScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const filteredData = destinationsData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Search</Text>
      <TextInput
        placeholder="Search destination..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Detail', { destination: item })}
          >
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardLocation}>{item.location}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

function FavoritesScreen() {
  return (
    <View style={styles.favoriteContainer}>
      <Ionicons name="heart" size={80} color="#00b894" />
      <Text style={styles.favoriteText}>No Favorites Yet</Text>
    </View>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ headerTintColor: '#00b894' }}
      />
    </Stack.Navigator>
  );
}

function SearchStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SearchHome"
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ headerTintColor: '#00b894' }}
      />
    </Stack.Navigator>
  );
}

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#00b894',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') {
            iconName = 'home';
          } else if (route.name === 'SearchTab') {
            iconName = 'search';
          } else if (route.name === 'Favorites') {
            iconName = 'heart';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: 'Home', headerShown: false }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchStack}
        options={{ title: 'Search', headerShown: false }}
      />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <BottomTabs />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#222',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 4,
  },
  cardImage: {
    width: '100%',
    height: 200,
  },
  cardContent: {
    padding: 14,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  cardLocation: {
    marginTop: 5,
    color: 'gray',
    fontSize: 15,
  },
  cardPrice: {
    marginTop: 10,
    color: '#00b894',
    fontWeight: 'bold',
    fontSize: 18,
  },
  detailContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  detailImage: {
    width: '100%',
    height: 320,
  },
  detailContent: {
    padding: 20,
  },
  detailTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222',
  },
  detailLocation: {
    marginTop: 8,
    fontSize: 17,
    color: 'gray',
  },
  detailPrice: {
    marginTop: 15,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00b894',
  },
  detailDescription: {
    marginTop: 20,
    fontSize: 16,
    lineHeight: 26,
    color: '#444',
  },
  searchInput: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  favoriteContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  favoriteText: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
});