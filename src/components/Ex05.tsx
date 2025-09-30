import axios from 'axios';
import React, { useState } from 'react';

export default function Ex05() {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>('');
    const [thumbnailUrl, setThumbnailUrl] = useState<string>('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        setFile(event.target.files?.[0] || null);
    };

    const handleUpload = async (): Promise<void> => {
        if (!file) {
            alert('Please select a file first.');
            return;
        }
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'LeeAnhs');
        formData.append('cloud_name', 'dpd0wfafv');

        try {
            const response = await axios.post('https://api.cloudinary.com/v1_1/dpd0wfafv/image/upload', formData);
            if (response.status === 200) {
                setImageUrl(response.data.secure_url);
                
                const thumbnailUrl = response.data.secure_url.replace(
                    '/upload/',
                    '/upload/w_150,h_150,c_thumb/'
                );
                setThumbnailUrl(thumbnailUrl);
            }
            console.log('Upload Success', response.data);
        } catch (error) {
            console.error('Error', error);
        }
    };

    return (
        <div>
            <h1>Tự động tạo thumbnail sau khi tải lên</h1>
            
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <button onClick={handleUpload}>Upload</button>
            
            {imageUrl && (
                <div style={{ marginTop: '20px' }}>
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                        <div>
                            <h3>Ảnh gốc:</h3>
                            <img 
                                src={imageUrl} 
                                alt="Original" 
                                style={{ maxWidth: '300px', border: '1px solid #ddd' }} 
                            />
                        </div>
                        
                        <div>
                            <h3>Thumbnail (150x150):</h3>
                            <img 
                                src={thumbnailUrl} 
                                alt="Thumbnail" 
                                style={{ width: '150px', height: '150px', border: '1px solid #ddd' }} 
                            />
                            <p style={{ fontSize: '12px', color: '#666' }}>
                                Kích thước: 150x150px
                            </p>
                        </div>
                    </div>
                    
                    <div style={{ marginTop: '15px', fontSize: '14px' }}>
                        <p><strong>URL ảnh gốc:</strong> <a href={imageUrl} target="_blank" rel="noopener noreferrer">Xem ảnh gốc</a></p>
                        <p><strong>URL thumbnail:</strong> <a href={thumbnailUrl} target="_blank" rel="noopener noreferrer">Xem thumbnail</a></p>
                    </div>
                </div>
            )}
        </div>
    );
}