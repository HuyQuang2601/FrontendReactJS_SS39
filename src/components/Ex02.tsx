import axios from 'axios';
import React, { useState } from 'react';
import { set } from 'react-hook-form';
import CryptoJS from 'crypto-js';

export default function Ex02() {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>('');
    const [imageData, setImageData] = useState<any>(null); 

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) : void => {
        setFile(event.target.files[0]);
        
    };

    const handleUpload = async () : Promise<void> => {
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
                setImageData(response.data); 
            }
            console.log('Upload Success', response.data);
        } catch (error) {
            console.error('Error', error);
        }
    }

    const handleDelete = async () : Promise<void> => {
        if (!imageData || !imageData.public_id) {
            alert('Không có ảnh để xóa!');
            return;
        }

        try {
            const timestamp = Math.round(Date.now() / 1000);
            const api_secret = 'jhZZN_0vcQyNQqCGrMdIq-TPr6s';
            
            const signature = CryptoJS.SHA1(
                `public_id=${imageData.public_id}&timestamp=${timestamp}${api_secret}`
            ).toString();

            const response = await axios.post('https://api.cloudinary.com/v1_1/dpd0wfafv/image/destroy', {
                public_id: imageData.public_id,
                api_key: '287839965749359', 
                timestamp: timestamp,
                signature: signature
            });
            
            if (response.status === 200 && response.data.result === 'ok') {
                setImageUrl('');
                setImageData(null);
                setFile(null);
                alert('Xóa ảnh thành công!');
            }
            console.log('Delete Success', response.data);
        } catch (error) {
            console.error('Delete Error', error);
            alert('Xóa ảnh thất bại!');
        }
    }

    return (
        <div>
            <h1>Ảnh vừa tải lên - Có thể xóa</h1>
            <img src={imageUrl}  />
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload}>Upload</button>
            
            {imageData && (
                <button 
                    onClick={handleDelete} 
                    style={{
                        marginLeft: '10px', 
                        backgroundColor: '#dc3545', 
                        color: 'white', 
                        border: 'none', 
                        padding: '5px 15px',
                        cursor: 'pointer'
                    }}
                >
                    Xóa ảnh
                </button>
            )}
        </div>
    );
}