import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import BookingScreen from '../screens/BookingScreen';
import LoginScreen from '../screens/LoginScreen';
import ProfileScreen from '../screens/ProfileScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ShowsScreen from '../screens/ShowsScreen';
import ShowtimesScreen from '../screens/ShowtimesScreen';
import TheatresScreen from '../screens/TheatresScreen';
import { getItem } from '../services/storage';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
    return (
        <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#1a1a2e' }}>
            <Tab.Screen name="Theatres" component={TheatresScreen} options={{ title: '🎭 Θέατρα' }} />
            <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: '👤 Προφίλ' }} />
        </Tab.Navigator>
    );
}

export default function Layout() {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

    useEffect(() => {
        const checkToken = async () => {
            const token = await getItem('token');
            setIsLoggedIn(!!token);
        };
        checkToken();
    }, []);

    if (isLoggedIn === null) {
        return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator size="large" color="#1a1a2e" /></View>;
    }

    return (
        <Stack.Navigator initialRouteName={isLoggedIn ? 'Main' : 'Login'}>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="Shows" component={ShowsScreen} options={{ title: 'Παραστάσεις' }} />
            <Stack.Screen name="Showtimes" component={ShowtimesScreen} options={{ title: 'Ημερομηνίες' }} />
            <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Κράτηση' }} />
        </Stack.Navigator>
    );
}