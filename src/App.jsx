import UserTable from "./components/users/UsersTable"
import UserForm from "./components/users/UserForm"
import Modal from "./components/common/Modal" 
import { useState } from "react" 
import './App.css'

const initialUsers = [
  { id: 1, firstName: "Leanne", lastName: "Graham", email: "sincere@april.biz", department: "Romaguera-Crona" },
  { id: 2, firstName: "Ervin", lastName: "Howell", email: "shanna@melissa.tv", department: "Deckow-Crist" },
];

export default function App() {
  const [users, setUsers] = useState(initialUsers);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddUser = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleSaveUser = (user) => {
    if (user.id) {
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
    } else {
      setUsers([...users, { ...user, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          User Management Dashboard
        </h1>
        <div className="flex justify-end mb-4">
          <button
            onClick={handleAddUser}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            ➕ Add User
          </button>
        </div>
        <UserTable users={users} onEdit={handleEditUser} onDelete={handleDeleteUser} />
      </div>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <UserForm user={editingUser} onSave={handleSaveUser} onCancel={() => setIsModalOpen(false)} />
        </Modal>
      )}
    </div>
  );
}
