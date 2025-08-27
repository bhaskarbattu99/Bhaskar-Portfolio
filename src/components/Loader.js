import React from 'react';
import './Loader.css';

const Loader = ({ darkMode }) => {
  return (
    <div className={`loader-container ${darkMode ? 'dark' : 'light'}`}>
      <div className="spinner">
        <div className="spinner-circle"></div>
      </div>
      <h2 className="loader-text">ʜᴀɴɢ ᴛɪɢʜᴛ! ᴘᴏʀᴛғᴏʟɪᴏ ɪs ᴏɴ ᴛʜᴇ ᴡᴀʏ...</h2>
    </div>
  );
}

export default Loader;