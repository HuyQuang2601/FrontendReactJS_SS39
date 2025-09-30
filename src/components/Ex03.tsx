import React, { useState, useRef } from 'react';
import axios from 'axios';
import Cropper from 'react-cropper';

export default function Ex03() {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>('');
    const [imageData, setImageData] = useState<any>(null);
    const [showEditor, setShowEditor] = useState<boolean>(false);
    const [originalImageUrl, setOriginalImageUrl] = useState<string>('');
    const cropperRef = useRef<HTMLImageElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            const url = URL.createObjectURL(selectedFile);
            setOriginalImageUrl(url);
            setShowEditor(true);
            setImageUrl('');
            setImageData(null);
        }
    };

    const handleEdit = () => {
        const imageElement: any = cropperRef?.current;
        const cropper: any = imageElement?.cropper;
        
        if (cropper) {
            const canvas = cropper.getCroppedCanvas();
            canvas.toBlob((blob: Blob) => {
                const editedFile = new File([blob], file?.name || 'edited-image.jpg', {
                    type: 'image/jpeg'
                });
                setFile(editedFile);
                const editedUrl = URL.createObjectURL(blob);
                setImageUrl(editedUrl);
                setShowEditor(false);
            });
        }
    };

    const handleUpload = async (): Promise<void> => {
        if (!file) {
            alert('Vui lòng chọn ảnh trước!');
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
    };

    const reset = () => {
        setShowEditor(false);
        setFile(null);
        setOriginalImageUrl('');
        setImageUrl('');
        setImageData(null);
    };

    return (
        <div>
            <h1>Chỉnh sửa ảnh (Crop/Resize) trước khi upload</h1>
            
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {file && <button onClick={reset} style={{marginLeft: '10px'}}>Reset</button>}

            {showEditor && originalImageUrl && (
                <div style={{ marginTop: '20px' }}>
                    <h3>Chỉnh sửa ảnh:</h3>
                    <div style={{ maxWidth: '500px', height: '400px' }}>
                        <Cropper
                            ref={cropperRef}
                            src={originalImageUrl}
                            style={{ height: '100%', width: '100%' }}
                            guides={false}
                            viewMode={1}
                            scalable={true}
                            cropBoxResizable={true}
                        />
                    </div>
                    <button onClick={handleEdit} style={{marginTop: '10px', marginRight: '10px'}}>
                        Áp dụng chỉnh sửa
                    </button>
                    <button onClick={reset}>Hủy</button>
                </div>
            )}

            {imageUrl && !showEditor && (
                <div style={{ marginTop: '20px' }}>
                    <h3>Ảnh đã chỉnh sửa:</h3>
                    <img src={imageUrl} alt="Edited" style={{ maxWidth: '300px' }} />
                    <br />
                    <button onClick={handleUpload} style={{marginTop: '10px'}}>
                        Upload lên Cloudinary
                    </button>
                </div>
            )}
        </div>
    );
}