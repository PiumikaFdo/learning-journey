
import { useNavigate } from 'react-router-dom';
import './App.css';

function App() {
  const navigate = useNavigate();



  return (
    <div className="App">
      <header className="App-header">
       <h1>Welcome to React</h1>
        <p>This is a simple React application.</p>
        <button className='user-button' onClick={() => navigate('/Users')}>User</button> 
      </header>
    </div>
  );
}

export default App;
