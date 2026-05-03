import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function setItem(key, value) {
    if (Platform.OS === 'web') {
        localStorage.setItem(key, value);
    } else {
        await AsyncStorage.setItem(key, value);
    }
}

export async function getItem(key) {
    if (Platform.OS === 'web') {
        return localStorage.getItem(key);
    } else {
        return await AsyncStorage.getItem(key);
    }
}

export async function removeItem(key) {
    if (Platform.OS === 'web') {
        localStorage.removeItem(key);
    } else {
        await AsyncStorage.removeItem(key);
    }
}