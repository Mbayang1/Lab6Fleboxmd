import AsyncStorage from '@react-native-async-storage/async-storage';
        
export async function saveSetting(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    console.log(`✅ Saved setting: ${key} = ${value}`);
  } catch (error) {
    console.error('❌ Error saving setting:', error);
  }
}
export async function getSetting(key) {
    try {
        const value = await AsyncStorage.getItem(key);
        return value != null ? JSON.parse(value) : null;
    } catch (error) {
        console.error('❌ Error retrieving setting:', error);
        return null;
    }
}