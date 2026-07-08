import { getReminders } from "@/services/reminderService";
import { useQuery } from "@tanstack/react-query";
import { Link } from "expo-router";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import ReminderListItem from "@/components/ReminderListItem";
import { SafeAreaView } from "react-native-safe-area-context";
import { Entypo } from "@expo/vector-icons";


export default function HomeScreen() {
    const { data, isLoading, error } = useQuery({
        queryKey: ['reminders'],
        queryFn: () => getReminders()});

    
        if(isLoading) {
            return <ActivityIndicator size={'large'} style={{marginTop: '20%'}}/>
        }

        if(error) {
            return (
                <Text  style={{marginTop: '20%', fontWeight: 'bold', alignSelf: 'center'}}>{error.message}</Text>
            )
        }

        
    return (
        <SafeAreaView style={{flex: 1, marginHorizontal: 20}}>
            
        
            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                renderItem={({item}) => <ReminderListItem reminderItem={item}/>}
                ListHeaderComponent={ <Text style={{fontSize: 27, fontWeight: 'bold', letterSpacing: 0.5, color: '#FF8C00', marginBottom: 15}} >Reminders</Text>}
                showsVerticalScrollIndicator={false}
            />

            <Link href={'/createUpdateReminder'} asChild>
            <Pressable style={{flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 10}} >
                <Entypo name="circle-with-plus" size={24} color={'#FF8C00'}/>
                <Text style={{fontWeight: '600', color: '#FF8C00', fontSize: 16}}>New Reminder</Text>
            </Pressable>
            </Link>
        
        </SafeAreaView>
       
    )
}