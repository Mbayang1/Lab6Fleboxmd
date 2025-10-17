import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { getSetting as getCredential } from '../services/settingsService';


export default function Index() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    (async () => {
      const token = await getCredential('apiToken');
      const pin = await getCredential('appPin');

      if (token || pin) {
        // You can add PIN verification logic here if needed
        setIsUnlocked(true);
      } else {
        setIsUnlocked(false);
      }
    })();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {isUnlocked ? (
        <Text>🔓 App Unlocked</Text>
      ) : (
        <Text>🔐 Please log in or enter your PIN</Text>
      )}
      
    </View>
  );
}
