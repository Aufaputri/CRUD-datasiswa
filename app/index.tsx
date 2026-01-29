import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Text,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Student = {
  id: number;
  name: string;
  kelas: string;
  jurusan: string;
  umur: string;
  isEdit?: boolean;
};

export default function IndexPage() {
  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [umur, setUmur] = useState("");
  const [students, setStudents] = useState<Student[]>([]);

  const STORAGE_KEY = "students";

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) setStudents(JSON.parse(data));
  }

  async function saveStorage(data: Student[]) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setStudents(data);
  }

  function addStudent() {
    if (!name || !kelas || !jurusan || !umur) return;

    const newStudent: Student = {
      id: Date.now(),
      name,
      kelas,
      jurusan,
      umur,
    };

    saveStorage([...students, newStudent]);

    setName("");
    setKelas("");
    setJurusan("");
    setUmur("");
  }

  function toggleEdit(id: number) {
    const updated = students.map((s) =>
      s.id === id ? { ...s, isEdit: !s.isEdit } : s
    );
    saveStorage(updated);
  }

  function updateField(
    id: number,
    field: "name" | "kelas" | "jurusan" | "umur",
    value: string
  ) {
    const updated = students.map((s) =>
      s.id === id ? { ...s, [field]: value } : s
    );
    setStudents(updated);
  }

  function deleteStudent(id: number) {
    const updated = students.filter((s) => s.id !== id);
    saveStorage(updated);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Data Siswa</Text>
      <Text style={styles.subtitle}>CRUD DATA SISWA</Text>

      {/* FORM INPUT */}
      <View style={styles.form}>
        <TextInput
          placeholder="Nama"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        <TextInput
          placeholder="Kelas"
          value={kelas}
          onChangeText={setKelas}
          style={styles.input}
        />
        <TextInput
          placeholder="Jurusan"
          value={jurusan}
          onChangeText={setJurusan}
          style={styles.input}
        />
        <TextInput
          placeholder="Umur"
          value={umur}
          onChangeText={setUmur}
          keyboardType="numeric"
          style={styles.input}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={addStudent}>
          <Text style={styles.saveText}>Simpan Data</Text>
        </TouchableOpacity>
      </View>

      {/* LIST DATA */}
      <ScrollView>
        {students.map((item) => (
          <View key={item.id} style={styles.card}>
            {item.isEdit ? (
              <>
                <TextInput
                  value={item.name}
                  onChangeText={(v) =>
                    updateField(item.id, "name", v)
                  }
                  style={styles.editTitle}
                />
                <TextInput
                  value={item.kelas}
                  onChangeText={(v) =>
                    updateField(item.id, "kelas", v)
                  }
                  style={styles.editInput}
                />
                <TextInput
                  value={item.jurusan}
                  onChangeText={(v) =>
                    updateField(item.id, "jurusan", v)
                  }
                  style={styles.editInput}
                />
                <TextInput
                  value={item.umur}
                  onChangeText={(v) =>
                    updateField(item.id, "umur", v)
                  }
                  keyboardType="numeric"
                  style={styles.editInput}
                />
              </>
            ) : (
              <>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text>Kelas: {item.kelas}</Text>
                <Text>Jurusan: {item.jurusan}</Text>
                <Text>Umur: {item.umur} tahun</Text>
              </>
            )}

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => toggleEdit(item.id)}
              >
                <Text style={styles.editText}>
                  {item.isEdit ? "Simpan" : "Edit"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteStudent(item.id)}
              >
                <Text style={styles.deleteText}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

/* STYLE */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fdf2f8", padding: 16 },
  title: { fontSize: 28, fontWeight: "bold", color: "#db2777" },
  subtitle: { color: "#f472b6", marginBottom: 16 },
  form: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#f9a8d4",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  saveBtn: {
    backgroundColor: "#ec4899",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: { color: "#fff", fontWeight: "bold" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#db2777",
  },
  editTitle: {
    fontSize: 18,
    fontWeight: "bold",
    borderBottomWidth: 1,
  },
  editInput: {
    borderBottomWidth: 1,
    marginBottom: 6,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  editBtn: {
    backgroundColor: "#fce7f3",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
  },
  editText: { color: "#db2777", fontWeight: "600" },
  deleteBtn: {
    backgroundColor: "#fee2e2",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
  },
  deleteText: { color: "#dc2626", fontWeight: "600" },
});
