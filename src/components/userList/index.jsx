import { useSelector, useDispatch } from 'react-redux';
import { deleteUser } from '../../redux/slices/userSlice';
import UserItem from '../userItem';
import { useState } from 'react';

const UserList = () => {
  const users = useSelector((state) => state.users.users);
  const dispatch = useDispatch();
  const [editingUserId, setEditingUserId] = useState(null);

  const handelDeleteUser = (id) => {
    dispatch(deleteUser(id));
  };

  return (
    <ul
      style={{
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
      }}>
      {users.map((user) => {
        return (
          <li
            style={{ width: '80%', display: 'flex', justifyContent: 'space-between' }}
            key={user.id}>
            <UserItem
              user={user}
              isEditing={editingUserId === user.id}
              onDone={() => setEditingUserId(null)}
            />
            {editingUserId !== user.id ? (
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  style={{ width: '100px' }}
                  onClick={() => setEditingUserId(user.id)}
                  type="button">
                  Edit
                </button>
                <button
                  style={{ width: '100px' }}
                  onClick={() => handelDeleteUser(user.id)}
                  type="button">
                  Delete
                </button>
              </div>
            ) : (
              <button
                style={{ width: '100px' }}
                onClick={() => setEditingUserId(null)}
                type="button">
                Cancel
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
};
export default UserList;
