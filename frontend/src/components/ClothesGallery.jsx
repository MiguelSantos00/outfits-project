import { forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import axios from 'axios';
import ClothingModal from './ClothingModal';

const ClothesGallery = forwardRef((props, ref) => {
  const [clothes, setClothes] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  useImperativeHandle(ref, () => ({
    refreshGallery: () => {
      fetchClothes();
    }
  }));

  const fetchClothes = async () => {
    try {
      const res = await axios.get('/api/clothes');
      setClothes(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch (err) {
      console.error('Failed to load clothes', err);
    }
  };

  useEffect(() => {
    fetchClothes();
  }, []);

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
        {clothes.map((item) => (
          <div 
            key={item.id} 
            style={{ border: '1px solid #ddd', padding: 8, borderRadius: 6, cursor: 'pointer' }}
            onClick={() => setSelectedItem(item)}
          >
            {item.image_url ? (
              <img
                src={item.image_url}
                alt={item.clothing_name ?? 'Clothing item'}
                style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6 }}
              />
            ) : (
              <div style={{ width: '100%', height: 140, background: '#f3f3f3', borderRadius: 6 }} />
            )}
            <div style={{ marginTop: 6, fontSize: 14 }}>
              <div>{item.clothing_name ?? `Item #${item.id}`}</div>
              <div style={{ color: '#666' }}>{item.brand || item.type}</div>
            </div>
          </div>
        ))}
      </div>

      <ClothingModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
});

export default ClothesGallery;