import "./global.css";
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text className="bg-blue-600 p-20 text-2xl text-green-600 ">Open up App.tsx to start working on your app!</Text>
      <Text className="m-50 bg-green-500 text-red-900 text-2xl">Go home</Text>

    <Text className="text-red-700 text-2xl bg-blue-500 mt-24">Happy</Text>
      <StatusBar style="auto" />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
