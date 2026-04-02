import React from 'react';

function PersonProfile({ personne }) {
  const { fullName, bio, imgSrc, profession } = personne;

  return (
    <div className="profile-card">
      <img src={imgSrc} alt={fullName} className="profile-img" />
      <h2>{fullName}</h2>
      <p className="profession">{profession}</p>
      <p className="bio">{bio}</p>
    </div>
  );
}

export default PersonProfile;