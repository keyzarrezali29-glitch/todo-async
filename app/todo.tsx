import { useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index(){
  const [Judul, setJudul] = useState("");
  const [taskItems, setTaskItems] = useState<string[]>([]);

  const simpan = async () => {
    if (Judul.trim().length === 0) return;
    try {
      const updated = [...taskItems, Judul];
      setTaskItems(updated);
      await AsyncStorage.setItem("task", JSON.stringify(updated));
      setJudul("");
    } catch (e) {
      console.error("Error reading data", e);
    }
  };

  const renderdata = async () => {
    try {
      const hasil1 = await AsyncStorage.getItem("task");
      if (hasil1 != null) {
        setTaskItems(JSON.parse(hasil1));
      }
    } catch (e) {
      console.error("Error reading data", e);
    }
  };

  const deleteitem = async () => {
    await AsyncStorage.removeItem("task");
    setTaskItems([]);
  };

  useEffect(() => {
    renderdata();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>To Do List App</Text>

        {taskItems.map((item, index) => (
          <View key={index} style={styles.taskBox}>
            <Text>{item}</Text>
          </View>
        ))}
      </ScrollView>

      <TextInput
        style={styles.input}
        placeholder="Masukan Tugas"
        value={Judul}
        onChangeText={setJudul}
      />

      <TouchableOpacity style={styles.button} onPress={simpan}>
        <Text style={styles.buttonText}>Tambah</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={deleteitem}>
        <Text style={styles.deleteText}>Hapus Semua</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F2F4F8", 
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#6A5ACD", 
  },

  taskBox: {
    backgroundColor: "#FFFFFF", 
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#DDD",
  },

  button: {
    backgroundColor: "#20B2AA",
    padding: 12,
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 10,
  },

  buttonText: {
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  deleteText: {
    color: "#B22222", 
    textAlign: "center",
    fontWeight: "bold",
  },
});
