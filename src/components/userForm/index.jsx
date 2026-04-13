import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addUser } from '../../redux/slices/userSlice';

const UserForm = () => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onSubmit', reValidateMode: 'onSubmit' });
  const errorMessage = errors.username?.message || errors.age?.message || errors.email?.message;

  const handelAddTodo = (data) => {
    dispatch(addUser(data));
    reset();
  };

  return (
    <form style={{ marginBottom: '20px' }} onSubmit={handleSubmit(handelAddTodo)}>
      <div>
        <input
          {...register('username', { required: 'Поля не должны быть пустыми!' })}
          type="text"
          placeholder="username..."
        />
        <input
          {...register('age', { required: 'Поля не должны быть пустыми!' })}
          type="text"
          placeholder="age..."
        />
        <input
          {...register('email', { required: 'Поля не должны быть пустыми!' })}
          type="text"
          placeholder="email..."
        />
        <button style={{ width: '100px' }}>Add</button>
      </div>
      {errorMessage && <span>{errorMessage}</span>}
    </form>
  );
};
export default UserForm;
