import axios from 'axios';
import React, { useState } from 'react';
import Resizer from 'react-image-file-resizer';

export default function Ex04() {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string>('');
    const [imageData, setImageData] = useState<any>(null);
    const [compressedFile, setCompressedFile] = useState<File | null>(null);
    const [showCompress, setShowCompress] = useState<boolean>(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setShowCompress(true);
            setImageUrl('');
            setImageData(null);
            setCompressedFile(null);
        }
    };

    const handleCompress = () => {
        if (!file) return;

        Resizer.imageFileResizer(
            file,
            800, 
            600, 
            'JPEG', 
            70,
            0,
            (uri) => {
                fetch(uri as string)
                    .then(res => res.blob())
                    .then(blob => {
                        const compressedFile = new File([blob], file.name, { type: 'image/jpeg' });
                        setCompressedFile(compressedFile);
                        const url = URL.createObjectURL(blob);
                        setImageUrl(url);
                        setShowCompress(false);
                    });
            },
            'base64'
        );
    };

    const handleUpload = async (): Promise<void> => {
        const fileToUpload = compressedFile || file;
        if (!fileToUpload) {
            alert('Vui lòng chọn ảnh trước!');
            return;
        }

        const formData = new FormData();
        formData.append('file', fileToUpload);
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
        setFile(null);
        setCompressedFile(null);
        setImageUrl('');
        setImageData(null);
        setShowCompress(false);
    };

    return (
        <div>
            <h1>Tối ưu chất lượng ảnh (Compress)</h1>
            
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {file && <button onClick={reset} style={{marginLeft: '10px'}}>Reset</button>}

            {showCompress && file && (
                <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ddd' }}>
                    <h3>Nén ảnh để giảm dung lượng:</h3>
                    <p><strong>File gốc:</strong> {file.name} - {Math.round(file.size / 1024)} KB</p>
                    <button onClick={handleCompress} style={{marginRight: '10px'}}>
                        Nén ảnh (Chất lượng: 70%)
                    </button>
                    <button onClick={() => setShowCompress(false)}>
                        Bỏ qua nén
                    </button>
                </div>
            )}

            {imageUrl && !showCompress && (
                <div style={{ marginTop: '20px' }}>
                    <h3>Ảnh {compressedFile ? 'đã nén' : 'gốc'}:</h3>
                    <img src={imageUrl} alt="Image" style={{ maxWidth: '300px' }} />
                    <br />
                    {compressedFile && (
                        <p><strong>Sau nén:</strong> {Math.round(compressedFile.size / 1024)} KB 
                        (Giảm {Math.round((file!.size - compressedFile.size) / 1024)} KB)</p>
                    )}
                    <button onClick={handleUpload} style={{marginTop: '10px'}}>
                        Upload lên Cloudinary
                    </button>
                </div>
            )}
        </div>
    );
}