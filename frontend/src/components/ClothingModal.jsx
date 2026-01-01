import './styles/ClothingModal.css';

export default function ClothingModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Image Section */}
        <div className="modal-image-section">
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.clothing_name ?? 'Clothing item'}
              className="modal-image"
            />
          ) : (
            <div className="modal-image-placeholder" />
          )}
        </div>

        {/* Details Section */}
        <div className="modal-details-section">
          <button className="modal-close-btn" onClick={onClose}>
            ×
          </button>
          
          <h2 className="modal-title">
            {item.clothing_name ?? `Item #${item.id}`}
          </h2>

          <div className="modal-details">
            <div className="modal-detail-item">
              <div className="modal-detail-label">TYPE</div>
              <div className="modal-detail-value">{item.type || 'N/A'}</div>
            </div>

            <div className="modal-detail-item">
              <div className="modal-detail-label">BRAND</div>
              <div className="modal-detail-value">{item.brand || 'N/A'}</div>
            </div>

            <div className="modal-detail-item">
              <div className="modal-detail-label">SIZE</div>
              <div className="modal-detail-value">{item.size || 'N/A'}</div>
            </div>

            <div className="modal-detail-item">
              <div className="modal-detail-label">COLOR</div>
              <div className="modal-color-display">
                {item.color_hex && (
                  <div 
                    className="modal-color-swatch"
                    style={{ backgroundColor: item.color_hex }}
                  />
                )}
                <span className="modal-detail-value">{item.color_name || 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}