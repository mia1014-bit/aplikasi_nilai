import { db } from './firebase.js';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy 
} from 'firebase/firestore';

// Referensi koleksi
const studentsCollection = collection(db, 'students');

// Fungsi untuk menambah data siswa
export async function addStudent(studentData) {
  try {
    const docRef = await addDoc(studentsCollection, {
      ...studentData,
      timestamp: new Date()
    });
    console.log("Document written with ID: ", docRef.id);
    return docRef.id;
  } catch (e) {
    console.error("Error adding document: ", e);
    throw e;
  }
}

// Fungsi untuk membaca semua data siswa
export async function getStudents() {
  try {
    const q = query(studentsCollection, orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    const students = [];
    querySnapshot.forEach((doc) => {
      students.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return students;
  } catch (e) {
    console.error("Error getting documents: ", e);
    throw e;
  }
}

// Fungsi untuk update data siswa
export async function updateStudent(id, studentData) {
  try {
    const studentDoc = doc(db, 'students', id);
    await updateDoc(studentDoc, {
      ...studentData,
      updatedAt: new Date()
    });
    console.log("Document updated with ID: ", id);
  } catch (e) {
    console.error("Error updating document: ", e);
    throw e;
  }
}

// Fungsi untuk menghapus data siswa
export async function deleteStudent(id) {
  try {
    const studentDoc = doc(db, 'students', id);
    await deleteDoc(studentDoc);
    console.log("Document deleted with ID: ", id);
  } catch (e) {
    console.error("Error deleting document: ", e);
    throw e;
  }
}