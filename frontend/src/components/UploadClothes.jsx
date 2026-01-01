import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ColorPicker from './ColorPicker';
import './styles/UploadClothes.css';

async function removeBackground(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = reader.result;
        const response = await axios.post('/api/removeBg', {
          imageData: base64,
          fileName: file.name
        });
        
        // Convert base64 response to blob
        const base64Data = response.data.outputPath.replace(/^data:image\/\w+;base64,/, '');
        const binaryData = atob(base64Data);
        const bytes = new Uint8Array(binaryData.length);
        for (let i = 0; i < binaryData.length; i++) {
          bytes[i] = binaryData.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: 'image/png' });
        resolve(blob);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function UploadClothes({ onUploadSuccess }) {
  const [form, setForm] = useState({
    type: 'upper',
    name_id: '',
    size_id: '',
    color_id: '',
    brand: '',
  });
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');
  const [names, setNames] = useState([]);
  const [colors, setColors] = useState([]);
  const [sizes, setSizes] = useState([]);

  useEffect(() => {
    const loadNames = async () => {
      try {
        const res = await axios.get(`/api/names/type/${form.type}`, {
          headers: { 'Cache-Control': 'no-cache' },
        });
        const list = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];
        setNames(list);
        if (list.length) {
          setForm((f) => ({ ...f, name_id: list[0].id.toString() }));
        }
      } catch (err) {
        console.error('Failed to load names', err);
        setNames([]);
      }
    };
    
    if (form.type) {
      loadNames();
    }

    const loadColors = async () => {
      try {
        const res = await axios.get('/api/colors', {
          headers: { 'Cache-Control': 'no-cache' },
        });
        const list = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];
        setColors(list);
        if (list.length) {
          setForm((f) => ({ ...f, color_id: list[0].id.toString() }));
        }
      } catch (err) {
        console.error('Failed to load colors', err);
        setColors([]);
      }
    };
    loadColors();

  }, [form.type]);

  useEffect(() => {
    const loadSizes = async () => {
      try {
        const resp = await axios.get(`/api/names/${form.name_id}`, {
          headers: { 'Cache-Control': 'no-cache' },
        });
        const clothingName = resp.data;
        if (clothingName.type == 'other') {
          clothingName.type = 'upper';
          return;
        }
        const res = await axios.get(`/api/sizes/type/${clothingName.type}`, {
          headers: { 'Cache-Control': 'no-cache' },
        });
        const list = Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];
        setSizes(list);
        if (list.length) {
          setForm((f) => ({ ...f, size_id: list[0].id.toString() }));
        }
      } catch (err) {
        console.error('Failed to load sizes', err);
        setSizes([]);
      }
    };
    if (form.name_id) {
      loadSizes();
    }
  }, [form.name_id]);
  
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Please choose an image.');
    if (!form.name_id || !form.size_id || !form.color_id) {
      return alert('Please select name, size, and color.');
    }

    try {
      setStatus('Removing background...');
      
      const processedBlob = await removeBackground(file);
      const processedFile = new File([processedBlob], file.name, { type: 'image/png' });

      setStatus('Uploading...');
      const clothesData = new FormData();
      clothesData.append('image', processedFile);
      clothesData.append('name_id', form.name_id);
      clothesData.append('size_id', form.size_id);
      clothesData.append('color_id', form.color_id);
      if (form.brand) clothesData.append('brand', form.brand);

      const res = await axios.post('/api/clothes', clothesData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      alert('Upload successful!');
      setForm({ ...form, brand: '' });
      setFile(null);
      setStatus('');
      
      if (onUploadSuccess) onUploadSuccess();
    } catch (err) {
      console.error(err);
      setStatus('');
      alert('Upload failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      
      <div className="form-group">
        <label className="form-label">Type</label>
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="form-select"
          required
        >
          <option value="upper">Upper</option>
          <option value="lower">Lower</option>
          <option value="foot_wear">Foot Wear</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Clothing Name</label>
        <select
          name="name_id"
          value={form.name_id}
          onChange={handleChange}
          className="form-select"
          required
          disabled={!names.length}
        >
          {!names.length && <option>Loading names...</option>}
          {names.length > 0 &&
            names.map((n) => (
              <option key={n.id} value={n.id}>
                {n.name}
              </option>
            ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Size</label>
        <select 
          name="size_id" 
          value={form.size_id} 
          onChange={handleChange}
          className="form-select"
          required
        >
          {!sizes.length && <option>Loading sizes...</option>}
          {sizes.length > 0 &&
            sizes.map((s) => (
              <option key={s.id} value={s.id}>
                {s.size}
              </option>
            ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Color</label>
        <ColorPicker
          colors={colors}
          selectedColorId={form.color_id}
          onChange={(colorId) => setForm({ ...form, color_id: colorId })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Brand (Optional)</label>
        <input 
          name="brand" 
          placeholder="Enter brand name" 
          value={form.brand} 
          onChange={handleChange}
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Image</label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="file-input"
        />
      </div>

      <button type="submit" className="submit-btn">
        Upload Clothing
      </button>

      {status && <p className="status-message">{status}</p>}
    </form>
  );
}