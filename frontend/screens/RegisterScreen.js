import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import CustomAlert from '../components/CustomAlert';
import { register } from '../services/api';

export default function RegisterScreen({ navigation }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [alert, setAlert] = useState({ visible: false, message: '', onConfirm: null, showCancel: false });

    const showAlert = (message, onConfirm = null, showCancel = false) => {
        setAlert({ visible: true, message, onConfirm, showCancel });
    };

    const hideAlert = () => {
        setAlert({ visible: false, message: '', onConfirm: null, showCancel: false });
    };

    const handleRegister = async () => {
        if (!name || !email || !password) {
            showAlert('Παρακαλώ συμπληρώστε όλα τα πεδία.');
            return;
        }
        try {
            await register(name, email, password);
            showAlert('Ο λογαριασμός σας δημιουργήθηκε επιτυχώς!', () => {
                hideAlert();
                navigation.navigate('Login');
            });
        } catch (err) {
            const message = err.response?.data?.message || 'Η εγγραφή απέτυχε. Δοκιμάστε ξανά.';
            showAlert(message);
        }
    };

    return (
        <View style={styles.container}>
            <CustomAlert
                visible={alert.visible}
                message={alert.message}
                onClose={hideAlert}
                onConfirm={alert.onConfirm}
                showCancel={alert.showCancel}
            />
            <Text style={styles.title}>🎭 Theatre Booking</Text>
            <Text style={styles.subtitle}>Εγγραφή</Text>
            <TextInput style={styles.input} placeholder="Ονοματεπώνυμο" value={name} onChangeText={setName} />
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>Εγγραφή</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.link}>Έχεις ήδη λογαριασμό; Σύνδεση</Text>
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