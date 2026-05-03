import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';

export default function CustomAlert({ visible, title, message, onClose, onConfirm, confirmText = 'OK', cancelText = 'Άκυρο', showCancel = false }) {
    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.box}>
                    {title ? <Text style={styles.title}>{title}</Text> : null}
                    <Text style={styles.message}>{message}</Text>
                    <View style={styles.buttons}>
                        {showCancel && (
                            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                                <Text style={styles.cancelText}>{cancelText}</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm || onClose}>
                            <Text style={styles.confirmText}>{confirmText}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    box: { backgroundColor: '#fff', borderRadius: 12, padding: 24, width: '80%', maxWidth: 400 },
    title: { fontSize: 18, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 8 },
    message: { fontSize: 15, color: '#444', marginBottom: 20 },
    buttons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
    cancelBtn: { padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
    cancelText: { color: '#666', fontWeight: 'bold' },
    confirmBtn: { backgroundColor: '#1a1a2e', padding: 10, borderRadius: 8, paddingHorizontal: 20 },
    confirmText: { color: '#fff', fontWeight: 'bold' },
});