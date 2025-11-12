import React, { useState } from 'react';
import raj from './raj.jpg'; // ✅ Make sure raj.jpg is in the same folder as this file

function ImageManipulation() {
  // State variables for image dimensions
  const [imgHeight, setImgHeight] = useState(200);
  const [imgWidth, setImgWidth] = useState(300);

  return (
    <div
      style={{
        border: '2px solid black',
        width: 'fit-content',
        padding: '20px',
        borderRadius: '10px',
        backgroundColor: '#f8f8f8',
      }}
    >
      <h3 style={{ textAlign: 'center', marginBottom: '10px' }}>🖼️ Image Manipulation</h3>

      {/* Image Display */}
      <div style={{ textAlign: 'center' }}>
        <img
          src={raj}
          alt="Sample"
          style={{
            height: `${imgHeight}px`, // ✅ Use template literals for consistent units
            width: `${imgWidth}px`,
            borderRadius: '8px',
            objectFit: 'cover',
            transition: 'all 0.2s ease-in-out',
          }}
        />
      </div>

      {/* Buttons for resizing */}
      <div
        style={{
          marginTop: '15px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          justifyContent: 'center',
        }}
      >
        <button onClick={() => setImgHeight((h) => h + 20)}>Increase Height</button>
        <button onClick={() => setImgHeight((h) => Math.max(50, h - 20))}>Decrease Height</button>
        <button onClick={() => setImgWidth((w) => w + 20)}>Increase Width</button>
        <button onClick={() => setImgWidth((w) => Math.max(50, w - 20))}>Decrease Width</button>
        <button onClick={() => { setImgHeight(200); setImgWidth(300); }}>Reset</button>
      </div>

      {/* Sliders for smoother control */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <label>
          Height:&nbsp;
          <input
            type="range"
            min="100"
            max="600"
            value={imgHeight}
            onChange={(e) => setImgHeight(Number(e.target.value))}
          />
          &nbsp;{imgHeight}px
        </label>
        <br />
        <label>
          Width:&nbsp;
          <input
            type="range"
            min="100"
            max="600"
            value={imgWidth}
            onChange={(e) => setImgWidth(Number(e.target.value))}
          />
          &nbsp;{imgWidth}px
        </label>
      </div>
    </div>
  );
}

export default ImageManipulation;
