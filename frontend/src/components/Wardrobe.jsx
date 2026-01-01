import axios from 'axios'
import React, { useState, useEffect, useRef } from 'react'
import UploadClothes from './UploadClothes';
import ClothesGallery from './ClothesGallery';
import './styles/Wardrobe.css';

export default function Wardrobe() {

    const [apiData, setApiData] = useState(null);
    const [activeTab, setActiveTab] = useState('gallery');
    const galleryRef = useRef();

    const fetchData = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/colors');
            setApiData(response.data);
        } catch (error) {
            console.error('Error fetching data from API:', error);
        }
    }

    useEffect(() => {
        fetchData();
    } , []);

    const handleUploadSuccess = () => {
        // Call the refresh method in ClothesGallery
        if (galleryRef.current) {
            galleryRef.current.refreshGallery();
        }
    };

    return (
        <div className="wardrobe-container">
            <div className="wardrobe-tabs">
                <button
                    className={`wardrobe-tab ${activeTab === 'gallery' ? 'active' : ''}`}
                    onClick={() => setActiveTab('gallery')}
                >
                    Gallery
                </button>
                <button
                    className={`wardrobe-tab ${activeTab === 'upload' ? 'active' : ''}`}
                    onClick={() => setActiveTab('upload')}
                >
                    Upload Clothes
                </button>
                
            </div>

            <div className="wardrobe-content">
                {activeTab === 'upload' && (
                    <div className="upload-section">
                        <UploadClothes onUploadSuccess={handleUploadSuccess} />
                    </div>
                )}

                {activeTab === 'gallery' && (
                    <div className="gallery-section">
                        <h2>My Clothes</h2>
                        <ClothesGallery ref={galleryRef} />
                    </div>
                )}
            </div>
        </div>
    )
}
