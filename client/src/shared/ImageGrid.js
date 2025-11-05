import React from 'react';

const ImageGrid = ({ images = [], selected = {}, onToggle }) => {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px'
  };

  return (
    <div style={gridStyle}>
      {images.map(img => (
        <div key={img.id} style={{ position:'relative' }}>
          <img src={img.small} alt={img.alt || 'img'} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius:8 }} />
          <label style={{
            position:'absolute', top:8, left:8, background:'rgba(255,255,255,0.9)', padding:'4px', borderRadius:4
          }}>
            <input
              type="checkbox"
              checked={!!selected[img.id]}
              onChange={()=>onToggle(img.id, img)}
            /> Select
          </label>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
