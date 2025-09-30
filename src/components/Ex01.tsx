import axios from 'axios';
import React, { useState } from 'react';
import { set } from 'react-hook-form';

export default function Ex01() {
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

    return (
        <div>
            <h1>Ảnh vừa tải lên</h1>
            <img src={imageUrl}  />
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload}>Upload</button>
            
            {imageData && (
                <div style={{marginTop: '20px', border: '1px solid #ccc', padding: '15px'}}>
                    <h3>Thông tin ảnh (Metadata):</h3>
                    <p><strong>Public ID:</strong> {imageData.public_id}</p>
                    <p><strong>Kích thước:</strong> {imageData.width} x {imageData.height} pixels</p>
                    <p><strong>Định dạng:</strong> {imageData.format}</p>
                    <p><strong>Dung lượng:</strong> {Math.round(imageData.bytes / 1024)} KB</p>
                    <p><strong>Ngày tạo:</strong> {new Date(imageData.created_at).toLocaleString('vi-VN')}</p>
                </div>
            )}
        </div>
    );
}
