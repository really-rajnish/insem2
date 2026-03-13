
import React from 'react';
import HeaderBar from './components/Headerbar';    
import ProfileCard from './components/ProfileCard';
import './App.css';
const customer = {
  name: 'Rajnish ',
  email: 'ranjanrajnish@gmail.com',
  location: 'India, In',
  membership: 'Gold',
};

function App() {
  return (
    <div className="app">
      <HeaderBar name={customer.name} membership={customer.membership} />

      <div className="main-layout">
        
        <ProfileCard
          name={customer.name}
          email={customer.email}
          location={customer.location}
          membership={customer.membership}
        />

        
      </div>
    </div>
  );
}

export default App;