
import React from 'react';

function ProfileCard({ name, email, location, membership }) {
  
  const nameDisplay = `Name: ${name}`;
  const emailDisplay = `Email: ${email}`;
  const locationDisplay = `Location: ${location}`;
  const membershipDisplay = `Membership: ${membership}`;

  return (
    <div className="profile-card">
      <h3>Profile Card</h3>
      <p><strong>{nameDisplay}</strong></p>
      <p>{emailDisplay}</p>
      <p>{locationDisplay}</p>
      <p>{membershipDisplay}</p>
    </div>
  );
}

export default ProfileCard;