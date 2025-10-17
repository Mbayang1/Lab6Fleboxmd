import AsyncStorage from '@react-native-async-storage/async-storage'; 

export async function saveCredentials(username, password) {
    try {
        const creds = { username, password };
        await AsyncStorage.setItem('credentials', JSON.stringify(creds));
        console.log('✅ Saved credentials');
    } catch (error) {
        console.error('❌ Error saving credentials:', error);
    }
}

export async function getCredentials() {
    try {
        const creds = await AsyncStorage.getItem('credentials');
        return creds != null ? JSON.parse(creds) : null;
    } catch (error) {
        console.error('❌ Error retrieving credentials:', error);
        return null;
    }
}

export async function clearCredentials() {
    try {
        await AsyncStorage.removeItem('credentials');
        console.log('✅ Cleared credentials');
    } catch (error) {
        console.error('❌ Error clearing credentials:', error);
    }
}

