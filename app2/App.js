import React, { useEffect } from 'react';
import { View, Text, Linking } from 'react-native';

export default function App() {
  useEffect(() => {
    const handleDeepLink = event => {
      console.log('Deep link opened:', event.url);
    };

    Linking.addEventListener('url', handleDeepLink);

    Linking.getInitialURL().then(url => {
      if (url) handleDeepLink({ url });
    });

    return () => Linking.removeAllListeners('url');
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Welcome to App2</Text>
    </View>
  );
}
