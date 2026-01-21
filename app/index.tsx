import { useEffect, useState } from "react";
import { Button, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [nama, setNama] = useState("");
  const [umur, setUmur] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");
                                                                                                                                                                                                                                                                                                                                                                                                                                                   
  const simpanData = async () => {
    const data = {
      nama,
      umur,
      kelas,
      jurusan,
    };
    await AsyncStorage.setItem("dataUser", JSON.stringify(data));
  };

  const ambilData = async () => {
    const value = await AsyncStorage.getItem("dataUser");
    if (value) {
      const data = JSON.parse(value);
      setNama(data.nama);
      setUmur(data.umur);
      setKelas(data.kelas);
      setJurusan(data.jurusan);
    }
  };

  const hapusData = async () => {
    await AsyncStorage.removeItem("dataUser");
    setNama("");
    setUmur("");
    setKelas("");
    setJurusan("");
  };

  useEffect(() => {
    ambilData();
  }, []);

  return (
    <SafeAreaView>
      <Text>Nama : {nama}</Text>
      <TextInput placeholder="Masukan Nama" value={nama} onChangeText={setNama} />

      <Text>Umur : {umur}</Text>
      <TextInput
        placeholder="Masukan Umur"
        value={umur}
        onChangeText={setUmur}
        keyboardType="numeric"
      />

      <Text>Kelas : {kelas}</Text>
      <TextInput
        placeholder="Masukan Kelas"
        value={kelas}
        onChangeText={setKelas}
      />

      <Text>Jurusan : {jurusan}</Text>
      <TextInput
        placeholder="Masukan Jurusan"
        value={jurusan}
        onChangeText={setJurusan}
      />

      <Button title="Simpan Data" onPress={simpanData} />
      <Button title="Ambil Data" onPress={ambilData} />
      <Button title="Hapus Data" onPress={hapusData} />
    </SafeAreaView>
  );
}