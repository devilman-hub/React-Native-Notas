import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  AppState, Alert, 
} from "react-native";
import estilos from "../Estilos/Style";
import RenderItem from "../Page/RenderItem";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { PushNotification } from "react-native/types_generated/index";



export interface Task {
  id: string;
  title: string;
  done: boolean;
  date: Date;
}


export default function Tablero() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selecteddate, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);



  useEffect(()=>{
    PushNotification.configure({
      onNotification:function(notification:any){
        console.log('NOTIFICATION:', notification)
        if(notification.data && notification.data.taskId){
          checkAndUpdateOverdueTasks()
        }
      }
      requestPermissions()
    })
  })


  // Guardar datos en AsyncStorage
  const storeData = async (value: Task[]) => {
    try {
      await AsyncStorage.setItem("my-todo", JSON.stringify(value));
    } catch (e) {
      console.log("Error guardando:", e);
    }
  };


  // Cargar datos al iniciar
  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem("my-todo");
      if (value != null) {
        const TLocals = JSON.parse(value).tasksWithDates = TLocals.map((task:any) => ({
          ...task,

          date: new Date(task.date),
        }));

        setTasks([...tasksWithDates]);

      }


    } catch (e) {
      console.log("Error", e);
    }
  };

  //Pidiendo la Fecha para ver si la Tarea está programada o no.
  const scheduleNotification = (task:Task)=>{
    const now = new Date()
    const taskDate = task.date

    //Fecha Futura para poder programar la Tarea.
    if(taskDate>now){
      const notificationId = Math.floor(Math.random()*1000000)
      PushNotification.localNotificationSchedule({
        id = notificationId,
        channelId = 'task-Reminders',
        title: '⏰ ¡Recordatorio! 🌟',
        message: `Es hora de: ${task.title}`,
        date: taskDate,
        data:{
          taskId:task.id,
          taskTitles:task.title,

        },

        allowedWhileIdle:true,
        repeatType:undefined

      })

      return notificationId

    }

    return undefined

  }


  const cancelNotification(notificationId:number){
    PushNotification.cancelLocalNotification({id:notificaionId.toString})
  }


  const generareTaskId = ()=>{
    return Date.now(.toStrinig(+Math.random().toString()36).subster(2,9)
  }



  // Fecha seleccionada
  const onDateChange = (event: any, selectedDate ?: Date) => {
    setShowDatePicker(false);
    if (event.type === "set" && selectedDate) {
      setDate(selectedDate);
      setShowTimePicker(true);
    }
  };


  // Tiempo seleccionado
  const onTimeChange = (event: any, time ?: Date) => {
    setShowTimePicker(false);
    if (time){
      const newDate = new Date(selecteddate)
      newDate.setHours(time.getHours());
      newDate.setMinutes(time.getMinutes());
      setDate(newDate);
    }
  };


  // Agregar tarea
  const addTask = () => {
    if (text.trim() === ''){
      Alert.alert('La tarea no debe estar vacía.')
      return
      } 

    const tmp = [...tasks]
    const taskId = generareTaskId()
    const newTasks:Task={
      id: taskId,
      title: text.trim(),
      done: false,
      date: selecteddate
    }

    const notificaionId = scheduleNotification(newTasks)
    if(notificaionId){
      newTasks.notificationId = notificaionId

    }

    tmp.push(newTasks)
    setTasks(tmp)
    storeData(tmp)
    setText('')
    setDate(new Date())

    if(notificationId){
      Alert.alert('Tarea Programada'),
      //Llamar una variable siempre va a ser Template (``).
      `La tarea ${newTasks.title}, está agendada para ${formatDateTime(selecteddate)}`
      
    }
    
    }

  };


  // Marcar o desmarcar tarea
  const markDone = (task: Task) => {
    const tmp = [...tasks]
    const index = tmp.findIndex(el=>el.id===task.id)
    if(index!==-1){
      tmp[index].done =!tmp[index].done
      if(tmp[index].done && tmp[index].notificaionId){
        cancelNotification(tmp[index].notificaionId){

        }

        else if(!tmp[index].done){
          const notificaionId = scheduleNotification(tmp[index])
          if(notificaionId){
            tmp[index].notificaionId = notificaionId
          }
        }

      }

    setTasks(tmp)
    storeData(tmp)
  }


  // Eliminar tarea
  const deleteFunction = (task: Task) => {
    Alert.alert('¿Está seguro que quiere borrar la Tarea?', 'Confirmar.',
    [{text: 'Cancelar', style: 'cancel'},
      {

        text: 'Eliminar',
        style: 'destructive',
        onPress:()=>{

          const tmp = [...tasks]
          const index = tmp.findIndex(el=>el.id === el.id)
          if(index !== -1){
            if(task.notificationId){
              cancelNotification(task.notificationId)
            }
            tmp.splice(index, 1)
            setTasks(tmp)
            storeData(tmp)
          }

        }

      }

    ]

  )

  }
  

  const formatDate = (date:Date)=>{
    return date.toLocaleDateString('es-ES',{
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'

    })
  }


  return (
    <View style={estilos.container}>
      <Text style={estilos.title}>Lista de Tareas</Text>

      <View style={estilos.inputcontainer}>
        <TextInput
          placeholder="Escriba"
          style={estilos.textinput}
          value={text}
          onChangeText={(t: string) => setText(t)}
        />
        

        <View style={estilos.ContenedorBoton}>
          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={estilos.boton}
          >
            <Text>📅</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={addTask} style={estilos.boton}>
            <Text>Agregar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          display="default"
          onChange={onTimeChange}
        />
      )}

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RenderItem
            item={item}
            markDone={markDone}
            deleteFuntion={deleteFunction}
          />
        )}
      />
    </View>
  );
}
