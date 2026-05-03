import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getShowtimes } from '../services/api';

export default function ShowtimesScreen({ navigation, route }) {
    const { showId, showTitle } = route.params;
    const [showtimes, setShowtimes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getShowtimes(showId)
            .then(res => {
                setShowtimes(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1a1a2e" />;

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{showTitle}</Text>
            <Text style={styles.subheader}>Διαθέσιμες Ημερομηνίες</Text>
            <FlatList
                data={showtimes}
                keyExtractor={item => item.showtime_id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('Booking', {
                            showtimeId: item.showtime_id,
                            showTitle,
                            showDate: item.show_date,
                            showTime: item.show_time
                        })}
                    >
                        <Text style={styles.date}>
                            📅 {new Date(item.show_date).toLocaleDateString('el-GR')}
                        </Text>
                        <Text style={styles.time}>🕐 {item.show_time}</Text>
                        <Text style={styles.seats}>
                            🎫 Διαθέσιμες θέσεις: {item.available_seats} / {item.total_seats}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
    header: { fontSize: 22, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
    subheader: { fontSize: 16, color: '#555', marginBottom: 16 },
    card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
    date: { fontSize: 16, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
    time: { fontSize: 14, color: '#666', marginBottom: 4 },
    seats: { fontSize: 14, color: '#888' },
});