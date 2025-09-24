import React from "react";

export default function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr className="text-center border-t">
      <td className="px-4 py-2 border">{user.id}</td>
      <td className="px-4 py-2 border">{user.firstName}</td>
      <td className="px-4 py-2 border">{user.lastName}</td>
      <td className="px-4 py-2 border">{user.email}</td>
      <td className="px-4 py-2 border">{user.department}</td>
      <td className="px-4 py-2 border space-x-2">
        <button
          onClick={() => onEdit(user)}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(user.id)}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
