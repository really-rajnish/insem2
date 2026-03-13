
import React from 'react';

function HeaderBar({ name, membership }) {
  const greeting = `Hello, ${name}! (${membership} Member)`;

  return (
    <header className="header-bar">
      <h1>{greeting}</h1>
      <p>Customer Profile System</p>
    </header>
  );
}

export default HeaderBar;