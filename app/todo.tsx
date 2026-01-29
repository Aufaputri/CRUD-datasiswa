import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Text,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Student = {
  id: number;
  name: string;
  kelas: string;
  jurusan: string;
  umur: string;
};

export default function IndexPage() {
  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [umur, setUmur] = useState("");
  const [students, setStudents] = useState<Student[]>([]);

  // ===== EDIT STATE =====
  const [editStudent, setEditStudent] = useState<Student | null>(null);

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

  function startEdit(student: Student) {
    setEditStudent({ ...student });
  }

  function saveEdit() {
    if (!editStudent) return;

    const updated = students.map((s) =>
      s.id === editStudent.id ? editStudent : s
    );

    saveStorage(updated);
    setEditStudent(null);
  }

  function deleteStudent(id: number) {
    const updated = students.filter((s) => s.id !== id);
    saveStorage(updated);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Data Siswa</Text>
      <Text style={styles.subtitle}>Tambah, edit & hapus data</Text>

      {/* FORM TAMBAH */}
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
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text>Kelas: {item.kelas}</Text>
            <Text>Jurusan: {item.jurusan}</Text>
            <Text>Umur: {item.umur} tahun</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => startEdit(item)}
              >
                <Text style={styles.editText}>Edit</Text>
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

      {/* ===== POPUP EDIT (MODAL) ===== */}
      <Modal visible={!!editStudent} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Edit Data Siswa</Text>

            <TextInput
              value={editStudent?.name}
              onChangeText={(v) =>
                setEditStudent({ ...editStudent!, name: v })
              }
              style={styles.input}
            />
            <TextInput
              value={editStudent?.kelas}
              onChangeText={(v) =>
                setEditStudent({ ...editStudent!, kelas: v })
              }
              style={styles.input}
            />
            <TextInput
              value={editStudent?.jurusan}
              onChangeText={(v) =>
                setEditStudent({ ...editStudent!, jurusan: v })
              }
              style={styles.input}
            />
            <TextInput
              value={editStudent?.umur}
              onChangeText={(v) =>
                setEditStudent({ ...editStudent!, umur: v })
              }
              keyboardType="numeric"
              style={styles.input}
            />

            <View style={styles.modalAction}>
              <TouchableOpacity onPress={() => setEditStudent(null)}>
                <Text>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveBtn} onPress={saveEdit}>
                <Text style={styles.saveText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* ================= STYLE ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdf2f8",
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#db2777",
  },
  subtitle: {
    color: "#f472b6",
    marginBottom: 16,
  },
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
  saveText: {
    color: "#fff",
    fontWeight: "bold",
  },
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
  editText: {
    color: "#db2777",
    fontWeight: "600",
  },
  deleteBtn: {
    backgroundColor: "#fee2e2",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
  },
  deleteText: {
    color: "#dc2626",
    fontWeight: "600",
  },

  /* MODAL */
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#db2777",
  },
  modalAction: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
});
