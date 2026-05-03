import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, TextInput } from 'react-native';
import { getShows } from '../services/api';

export default function ShowsScreen({ navigation, route }) {
    const { theatreId, theatreName } = route.params;
    const [shows, setShows] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getShows(theatreId)
            .then(res => {
                setShows(res.data);
                setFiltered(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleSearch = (text) => {
        setSearch(text);
        setFiltered(shows.filter(s =>
            s.title.toLowerCase().includes(text.toLowerCase())
        ));
    };

    if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1a1a2e" />;

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{theatreName}</Text>
            <TextInput
                style={styles.search}
                placeholder="Αναζήτηση παράστασης..."
                value={search}
                onChangeText={handleSearch}
            />
            <FlatList
                data={filtered}
                keyExtractor={item => item.show_id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('Showtimes', { showId: item.show_id, showTitle: item.title })}
                    >
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.info}>⏱ {item.duration} λεπτά  |  {item.age_rating}</Text>
                        <Text style={styles.description}>{item.description}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
    header: { fontSize: 22, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 12 },
    search: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14, borderWidth: 1, borderColor: '#ddd' },
    card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
    title: { fontSize: 18, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
    info: { fontSize: 13, color: '#666', marginBottom: 4 },
    description: { fontSize: 13, color: '#888' },
});