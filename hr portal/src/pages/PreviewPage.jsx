import React, { useState } from 'react';
import html2canvas from 'html2canvas';

export default function PreviewPage() {
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(false);

  const capture = async () => {
    setLoading(true);
    try {
      // capture the main app card area for a compact preview
      const el = document.querySelector('.app-shell');
      if (!el) throw new Error('Preview area not found');
      const canvas = await html2canvas(el, { backgroundColor: null, scale: 1.5 });
      const data = canvas.toDataURL('image/png');
      setImg(data);
    } catch (e) {
      alert('Capture failed: ' + (e.message || e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Preview & Screenshot</h2>
      <p>Click <strong>Capture</strong> to generate a downloadable screenshot of the current app UI (captures the page layout).</p>
      <div style={{display:'flex',gap:10,alignItems:'center',marginBottom:12}}>
        <button className="btn primary" onClick={capture} disabled={loading}>{loading ? 'Capturing...' : 'Capture'}</button>
        {img && (
          <a className="btn ghost" href={img} download={`hr-portal-preview-${Date.now()}.png`}>Download PNG</a>
        )}
      </div>

      {img && (
        <div className="card">
          <h4>Captured preview</h4>
          <img src={img} alt="preview" style={{maxWidth:'100%'}} />
        </div>
      )}
    </div>
  );
}
