import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CustomAlert from '../components/CustomAlert';
import { createReservation, getTicketCategories } from '../services/api';

export default function BookingScreen({ navigation, route }) {
    const { showtimeId, showTitle, showDate, showTime } = route.params;
    const [categories, setCategories] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [loading, setLoading] = useState(true);
    const [alert, setAlert] = useState({ visible: false, message: '', onConfirm: null, showCancel: false });

    const showAlert = (message, onConfirm = null, showCancel = false) => {
        setAlert({ visible: true, message, onConfirm, showCancel });
    };

    const hideAlert = () => {
        setAlert({ visible: false, message: '', onConfirm: null, showCancel: false });
    };

    useEffect(() => {
        getTicketCategories(showtimeId)
            .then(res => {
                setCategories(res.data);
                const initial = {};
                res.data.forEach(c => initial[c.category_id] = 0);
                setQuantities(initial);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const updateQuantity = (categoryId, delta) => {
        setQuantities(prev => ({
            ...prev,
            [categoryId]: Math.max(0, (prev[categoryId] || 0) + delta)
        }));
    };

    const handleBooking = async () => {
        const items = categories
            .filter(c => quantities[c.category_id] > 0)
            .map(c => ({
                category_id: c.category_id,
                quantity: quantities[c.category_id],
                unit_price: c.price
            }));

        if (items.length === 0) {
            showAlert('Παρακαλώ επιλέξτε τουλάχιστον ένα εισιτήριο.');
            return;
        }

        try {
            await createReservation(showtimeId, items);
            showAlert('Η κράτησή σας καταχωρήθηκε επιτυχώς!', () => {
                hideAlert();
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Main' }],
                });
            });
        } catch (err) {
            showAlert('Η κράτηση απέτυχε. Δοκιμάστε ξανά.');
        }
    };

    const total = categories.reduce((sum, c) => sum + (quantities[c.category_id] || 0) * c.price, 0);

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
            <Text style={styles.header}>{showTitle}</Text>
            <Text style={styles.info}>
                📅 {new Date(showDate).toLocaleDateString('el-GR')}  🕐 {showTime}
            </Text>

            <FlatList
                data={categories}
                keyExtractor={item => item.category_id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.cardLeft}>
                            <Text style={styles.categoryName}>{item.name}</Text>
                            <Text style={styles.price}>{item.price}€</Text>
                            <Text style={styles.available}>Διαθέσιμα: {item.available_seats}</Text>
                        </View>
                        <View style={styles.counter}>
                            <TouchableOpacity style={styles.counterBtn} onPress={() => updateQuantity(item.category_id, -1)}>
                                <Text style={styles.counterText}>−</Text>
                            </TouchableOpacity>
                            <Text style={styles.quantity}>{quantities[item.category_id] || 0}</Text>
                            <TouchableOpacity style={styles.counterBtn} onPress={() => updateQuantity(item.category_id, 1)}>
                                <Text style={styles.counterText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <View style={styles.footer}>
                <Text style={styles.total}>Σύνολο: {total.toFixed(2)}€</Text>
                <TouchableOpacity style={styles.button} onPress={handleBooking}>
                    <Text style={styles.buttonText}>Κράτηση</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
    header: { fontSize: 22, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
    info: { fontSize: 14, color: '#666', marginBottom: 16 },
    card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 },
    cardLeft: { flex: 1 },
    categoryName: { fontSize: 16, fontWeight: 'bold', color: '#1a1a2e' },
    price: { fontSize: 14, color: '#666' },
    available: { fontSize: 12, color: '#888' },
    counter: { flexDirection: 'row', alignItems: 'center' },
    counterBtn: { backgroundColor: '#1a1a2e', width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
    counterText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    quantity: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 12, color: '#1a1a2e' },
    footer: { backgroundColor: '#fff', padding: 16, borderRadius: 8, elevation: 2 },
    total: { fontSize: 18, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 12 },
    button: { backgroundColor: '#1a1a2e', padding: 16, borderRadius: 8, alignItems: 'center' },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});