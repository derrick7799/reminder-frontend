import {router, Stack} from "expo-router";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "react-native";

const queryClient = new QueryClient();

export default function RootLayout() {
    return (
        
        <QueryClientProvider client={queryClient}>
            <Stack>
                <Stack.Screen name="index" options={{headerShown: false}}/>
                <Stack.Screen 
                    name="createUpdateReminder" 
                    options={{
                        presentation: 'modal',
                        headerTitle: 'New Reminder',
                        headerLeft: () => <Text onPress={() => router.back()} style={{color: '#FF8C00'}}>Cancle</Text>
                    }} />
            </Stack>
        </QueryClientProvider>
        
    ) 
}