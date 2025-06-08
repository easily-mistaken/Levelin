import AsyncStorage from '@react-native-async-storage/async-storage';

export async function isAuthenticated() {
    const token = await AsyncStorage.getItem('@diem:token');
    if (!token) {
        return false;
    }
    return false;
}