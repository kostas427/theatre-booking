import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CustomAlert from '../components/CustomAlert';
import { cancelReservation, getUserReservations } from '../services/api';
import { getItem, removeItem } from '../services/storage';

export default function ProfileScreen({ navigation }) {
    const [user, setUser] = useState(null);
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [alert, setAlert] = useState({ visible: false, message: '', onConfirm: null, showCancel: false });

    const showAlert = (message, onConfirm = null, showCancel = false) => {
        setAlert({ visible: true, message, onConfirm, showCancel });
    };

    const hideAlert = () => {
        setAlert({ visible: false, message: '', onConfirm: null, showCancel: false });
    };

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const userData = await getItem('user');
        setUser(JSON.parse(userData));
        try {
            const res = await getUserReservations();
            setReservations(res.data);
        } catch (err) {
            showAlert('Αδυναμία φόρτωσης κρατήσεων.');
        }
        setLoading(false);
    };

    const handleCancel = (reservationId) => {
        showAlert(
            'Είστε σίγουροι ότι θέλετε να ακυρώσετε την κράτηση;',
            async () => {
                hideAlert();
                try {
                    await cancelReservation(reservationId);
                    showAlert('Η κράτηση ακυρώθηκε επιτυχώς!');
                    loadData();
                } catch {
                    showAlert('Αδυναμία ακύρωσης.');
                }
            },
            true
        );
    };

    const handleLogout = () => {
        showAlert(
            'Είστε σίγουροι ότι θέλετε να αποσυνδεθείτε;',
            async () => {
                hideAlert();
                await removeItem('token');
                await removeItem('user');
                navigation.replace('Login');
            },
            true
        );
    };

    if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1a1a2e" />;

    return (
        <View style={styles.container}>
            <CustomAlert
                visible={alert.visible}
                message={alert.message}
                onClose={hideAlert}
                onConfirm={alert.onConfirm}
                showCancel={alert.showCancel}
            />

            <View style={styles.userCard}>
                <Text style={styles.userName}>👤 {user?.name}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Αποσύνδεση</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Οι Κρατήσεις μου</Text>

            {reservations.length === 0 ? (
                <Text style={styles.empty}>Δεν υπάρχουν κρατήσεις.</Text>
            ) : (
                <FlatList
                    data={reservations}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Text style={styles.showTitle}>{item.show_title}</Text>
                            <Text style={styles.info}>🎭 {item.theatre_name}</Text>
                            <Text style={styles.info}>📅 {new Date(item.show_date).toLocaleDateString('el-GR')}  🕐 {item.show_time}</Text>
                            <Text style={styles.info}>🎫 {item.category_name} x{item.quantity}  —  {(item.unit_price * item.quantity).toFixed(2)}€</Text>
                            <Text style={[styles.status, item.status === 'cancelled' && styles.cancelled]}>
                                {item.status === 'confirmed' ? '✅ Επιβεβαιωμένη' : '❌ Ακυρωμένη'}
                            </Text>
                            {item.status === 'confirmed' && (
                                <TouchableOpacity style={styles.cancelBtn} onPress={() => handleCancel(item.reservation_id)}>
                                    <Text style={styles.cancelText}>Ακύρωση</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
    userCard: { backgroundColor: '#1a1a2e', padding: 20, borderRadius: 8, marginBottom: 20 },
    userName: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
    userEmail: { fontSize: 14, color: '#aaa', marginBottom: 12 },
    logoutBtn: { backgroundColor: '#e74c3c', padding: 10, borderRadius: 6, alignItems: 'center' },
    logoutText: { color: '#fff', fontWeight: 'bold' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 12 },
    empty: { textAlign: 'center', color: '#888', fontSize: 16, marginTop: 32 },
    card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2 },
    showTitle: { fontSize: 16, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
    info: { fontSize: 13, color: '#666', marginBottom: 2 },
    status: { fontSize: 13, color: 'green', marginTop: 6 },
    cancelled: { color: 'red' },
    cancelBtn: { backgroundColor: '#e74c3c', padding: 8, borderRadius: 6, alignItems: 'center', marginTop: 8 },
    cancelText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
});