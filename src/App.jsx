import './App.css';
import UserForm from './components/userForm';
import UserList from './components/userList';

function App() {
  return (
    <div className="main-container">
      <div>
        {' '}
        <h1>Add new User</h1>
        <UserForm />
      </div>
      <div>
        <h1>User List</h1>
        <UserList />
      </div>
    </div>
  );
}

export default App;
