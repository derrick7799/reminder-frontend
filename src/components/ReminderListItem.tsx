import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { MaterialCommunityIcons, AntDesign, Ionicons } from '@expo/vector-icons';
import { useState } from "react";
import { Reminder } from "@/types/reminderType";
import { useMutation } from "@tanstack/react-query";
import { completedReminder } from "@/services/reminderService";
import { Link } from "expo-router";

type ReminderListItemProps = {
    reminderItem: Reminder;
}

export default function ReminderListItem({reminderItem}: ReminderListItemProps) {
    const [ isCompleted, setIsCompleted ] = useState<boolean>(reminderItem.completed);



  const {mutate: completeTask} = useMutation({
    mutationFn: (isReminderCompleted: boolean) => completedReminder(reminderItem.id, isReminderCompleted),
    onSuccess: (data) => {
        setIsCompleted(data.completed)
    },
    onError: (error) => {
        Alert.alert("Error", error.message)
    } 
  }) 

    return (
     <TouchableOpacity 
        onPress={() => completeTask(isCompleted)}
        style={{
            flexDirection: 'row', 
            alignItems: 'center', 
            gap: 5,
            marginBottom: 20,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: 'grey',
            paddingBottom: 10
        }}
        >
            {isCompleted ? 
            <MaterialCommunityIcons name="circle-slice-8" size={22} color="#FF8C00" style={{ alignSelf: 'flex-start' }} />
            
            : 
            <MaterialCommunityIcons
             name="checkbox-blank-circle-outline" 
             size={22} 
             color="grey" 
             style={{ 
                alignSelf: 'flex-start',
                
                }} 
            />
            }
            
            <View style={{gap: 5, flexShrink: 1, }}>
            <Text style={{fontSize: 15}}>{reminderItem.reminder}</Text>
            {!!reminderItem.notes && <Text style={{fontSize: 13, color: 'grey'}}>{reminderItem.notes}</Text>}
            
            </View>
      <Link href={`createUpdateReminder/?id=${reminderItem.id}`} asChild>
      <Ionicons
        name="information-circle-outline"
        size={17}
        color="#FF8C00"
        style={{ marginLeft: 'auto', marginRight: 5, alignSelf: 'flex-start' }}
        onPress={() => console.log('Navigate to edit')}
      />
      </Link>
        </TouchableOpacity>
    )
}