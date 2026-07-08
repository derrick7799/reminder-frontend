import { createReminder, deleteReminder, getReminderById, updayeOldReminder } from "@/services/reminderService";
import { InsertReminder } from "@/types/reminderType";
import { Mutation, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, Alert, ActivityIndicator, Pressable } from "react-native";

export default function createUpdateReminder() {
    const { id } = useLocalSearchParams<{id: string}>();
    const reminderId = parseInt(id);
    const router = useRouter()
    const [ reminder, setReminder ] = useState<string>('');
    const [ notes, setNotes ] = useState<string>('');
    
    const queryClient = useQueryClient();
    console.log(id);


    const { data, isLoading, error} = useQuery({
        queryKey: ['reminders', reminderId],
        queryFn: () => getReminderById(reminderId),
        enabled: !!reminderId,
    });

    useEffect(() => {
        if(data) {
            setReminder(data.reminder);
            setNotes(data.notes)
        }
    }, [data])

    // if(isLoading) {
    //             return <ActivityIndicator size={'large'} style={{marginTop: '20%'}}/>
    //         }
    
    //         if(error) {
    //             return (
    //                 <Text  style={{marginTop: '20%', fontWeight: 'bold', alignSelf: 'center'}}>{error.message}</Text>
    //             )
            // }

    const { mutate: saveReminder, isPending } = useMutation({
        mutationFn: () => {
            let newReminder: InsertReminder = {
                reminder,
                userId: 1
            }

            if(notes) {
                newReminder.notes = notes;
            }
            return createReminder(newReminder);

            
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['reminders']})
            router.back()
        },
        onError: (error) => {
            Alert.alert("Error", error.message)
        }
    })

    const {mutate: updateReminder} = useMutation({
        mutationFn: () => {
            const newReminder = {
                reminder,
                notes: notes ? notes : null
            }
            return updayeOldReminder(reminderId, newReminder)
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['reminders']})
            router.back()
        },
        onError: (error) => {
            Alert.alert("Error", error.message)
        }
    });


    const {mutate: removeReminder} = useMutation({
        mutationFn: () => deleteReminder(reminderId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['reminders']})
            router.back()
        },
        onError: (error) => {
            Alert.alert("Error", error.message)
        }

    })

    const isBottonDisable = () => isPending || !reminder;

    const onDonePress = () => {
        if(reminderId) {
            return updateReminder()
        }

        return saveReminder()
    }

    return (
      <>
        <Stack.Screen options={{
            headerRight: () => <Text disabled={isBottonDisable()} style={{color: '#FF8C00'}} onPress={() => onDonePress()}>Done</Text>
        }}/>
        <View style={styles.inputBox}>
            <TextInput
                placeholder="Title"
                value={reminder}
                onChangeText={setReminder}
                multiline
            />

            <View style={styles.divider}/>

            <TextInput
                placeholder="Notes"
                value={notes}
                onChangeText={setNotes}
                multiline
            />

            
        </View>

         {!!reminderId &&
                <Pressable onPress={() => removeReminder()} style={styles.inputBox}>
                    <Text style={{color: 'crimson'}}>Delete</Text>
                </Pressable>
            }
      </>  
    )
}

const styles = StyleSheet.create({
    divider: {
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBlockColor: 'lightgrey',

    },
    inputBox: {
        backgroundColor: 'white',
        marginHorizontal: 15,
        marginTop: 20,
        borderRadius: 10,
        padding: 10,
        gap: 10
    }
})