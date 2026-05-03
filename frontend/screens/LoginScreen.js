import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import CustomAlert from '../components/CustomAlert';
import { login } from '../services/api';
import { setItem } from '../services/storage';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [alert, setAlert] = useState({ visible: false, message: '' });

    const showAlert = (message) => {
        setAlert({ visible: true, message });
    };

    const hideAlert = () => {
        setAlert({ visible: false, message: '' });
    };

    const handleLogin = async () => {
        if (!email || !password) {
            showAlert('Παρακαλώ συμπληρώστε όλα τα πεδία.');
            return;
        }
        try {
            const res = await login(email, password);
            await setItem('token', res.data.token);
            await setItem('user', JSON.stringify(res.data.user));
            navigation.replace('Main');
        } catch (err) {
            showAlert('Λάθος email ή password.');
        }
    };

    return (
        <View style={styles.container}>
            <CustomAlert
                visible={alert.visible}
                message={alert.message}
                onClose={hideAlert}
            />
            <Text style={styles.title}>🎭 Theatre Booking</Text>
            <Text style={styles.subtitle}>Σύνδεση</Text>
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Σύνδεση</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.link}>Δεν έχεις λογαριασμό; Εγγραφή</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f5f5f5' },
    title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 8, color: '#1a1a2e' },
    subtitle: { fontSize: 20, textAlign: 'center', marginBottom: 32, color: '#555' },
    input: { backgroundColor: '#fff', padding: 14, borderRadius: 8, marginBottom: 16, fontSize: 16, borderWidth: 1, borderColor: '#ddd' },
    button: { backgroundColor: '#1a1a2e', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    link: { textAlign: 'center', color: '#1a1a2e', fontSize: 14 },
});