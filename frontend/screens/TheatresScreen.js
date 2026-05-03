import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getTheatres } from '../services/api';

export default function TheatresScreen({ navigation }) {
    const [theatres, setTheatres] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTheatres()
            .then(res => {
                setTheatres(res.data);
                setFiltered(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleSearch = (text) => {
        setSearch(text);
        setFiltered(theatres.filter(t =>
            t.name.toLowerCase().includes(text.toLowerCase()) ||
            t.location.toLowerCase().includes(text.toLowerCase())
        ));
    };

    if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1a1a2e" />;

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.search}
                placeholder="Αναζήτηση θεάτρου ή τοποθεσίας..."
                value={search}
                onChangeText={handleSearch}
            />
            <FlatList
                data={filtered}
                keyExtractor={item => item.theatre_id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('Shows', { theatreId: item.theatre_id, theatreName: item.name })}
                    >
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.location}>📍 {item.location}</Text>
                        <Text style={styles.description}>{item.description}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
    search: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 14, borderWidth: 1, borderColor: '#ddd' },
    card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
    name: { fontSize: 18, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
    location: { fontSize: 14, color: '#666', marginBottom: 4 },
    description: { fontSize: 13, color: '#888' },
});