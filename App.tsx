import { useEffect, useState } from "react";
import { usersCollection } from "./firebase";
import { addDoc, onSnapshot } from "firebase/firestore";
import { InputField } from "./components/InputField";
import { DataTable, type Column } from "./components/DataTable";
import Navbar from "./Navbar"; // 👈 import Navbar

interface User {
  id: string;
  name: string;
  age: number;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">("");

  const columns: Column<User>[] = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
  ];

  useEffect(() => {
    const unsub = onSnapshot(usersCollection, (snapshot) => {
      const data: User[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<User, "id">),
      }));
      setUsers(data);
    });

    return () => unsub();
  }, []);

  const addUser = async () => {
    if (!name || !age) {
      alert("Please enter both name and age");
      return;
    }
    await addDoc(usersCollection, { name, age: Number(age) });
    setName("");
    setAge("");
  };

  return (
    <div>
      <Navbar /> {/* 👈 Navbar at top */}

      <div className="p-6 space-y-6">
        {/* Inputs */}
        <div className="flex gap-4">
          <InputField
            label="Name"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <InputField
            label="Age"
            placeholder="Enter age"
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
          />
          <button
            onClick={addUser}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        {/* Table */}
        <DataTable
          data={users}
          columns={columns}
          selectable
          onRowSelect={(rows) => console.log("Selected rows:", rows)}
        />
      </div>
    </div>
  );
}
