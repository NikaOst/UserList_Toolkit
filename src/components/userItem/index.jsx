import { useDispatch } from 'react-redux';
import { editUser } from '../../redux/slices/userSlice';
import { useForm } from 'react-hook-form';

const UserItem = ({ user, isEditing, onDone }) => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onSubmit', reValidateMode: 'onSubmit' });
  const errorMessage = errors.username?.message || errors.age?.message || errors.email?.message;

  const handelEditUser = (data) => {
    dispatch(editUser({ ...data, id: user.id }));
    onDone();
  };

  return !isEditing ? (
    <p>
      {user.username}, {user.age}, {user.email}
    </p>
  ) : (
    <div>
      <form style={{ display: 'flex', gap: '130px' }} onSubmit={handleSubmit(handelEditUser)}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <input
            {...register('username', { required: 'Поля не должны быть пустыми!' })}
            type="text"
            placeholder="username..."
            defaultValue={user.username}
          />
          <input
            {...register('age', { required: 'Поля не должны быть пустыми!' })}
            type="text"
            placeholder="age..."
            defaultValue={user.age}
          />
          <input
            {...register('email', { required: 'Поля не должны быть пустыми!' })}
            type="text"
            placeholder="email..."
            defaultValue={user.email}
          />
        </div>
        <button style={{ width: '100px' }}>Edit</button>
        {errorMessage && <span>{errorMessage}</span>}
      </form>
    </div>
  );
};
export default UserItem;
