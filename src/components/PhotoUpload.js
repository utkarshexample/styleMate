import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Box, Typography, Button, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

const DropzoneContainer = styled(Paper)(({ theme, isDragActive }) => ({
  border: `2px dashed ${isDragActive ? theme.palette.primary.main : theme.palette.grey[300]}`,
  borderRadius: theme.spacing(2),
  padding: theme.spacing(4),
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  backgroundColor: isDragActive ? theme.palette.primary.light + '20' : 'transparent',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.palette.primary.light + '10',
  },
}));

const UploadIcon = styled(Box)(({ theme }) => ({
  fontSize: '4rem',
  color: theme.palette.primary.main,
  marginBottom: theme.spacing(2),
}));

const ImagePreview = styled('img')(({ theme }) => ({
  maxWidth: '100%',
  maxHeight: '300px',
  borderRadius: theme.spacing(1),
  marginBottom: theme.spacing(2),
}));

const PhotoUpload = ({ onImageUpload }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      onImageUpload(file);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  return (
    <Box>
      <Typography variant="h4" component="h2" gutterBottom textAlign="center">
        Upload Your Photo
      </Typography>
      <Typography variant="body1" color="text.secondary" textAlign="center" paragraph>
        Drag and drop your photo here, or click to select a file
      </Typography>
      
      <DropzoneContainer {...getRootProps()} isDragActive={isDragActive}>
        <input {...getInputProps()} />
        <UploadIcon>
          {isDragActive ? <CloudUploadIcon fontSize="inherit" /> : <PhotoCameraIcon fontSize="inherit" />}
        </UploadIcon>
        <Typography variant="h6" gutterBottom>
          {isDragActive ? 'Drop your photo here' : 'Choose a photo or drag it here'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Supports: JPEG, PNG, GIF, WebP (max 10MB)
        </Typography>
      </DropzoneContainer>

      <Box mt={3} textAlign="center">
        <Typography variant="body2" color="text.secondary">
          💡 Tip: For best results, use a clear photo with good lighting
        </Typography>
      </Box>
    </Box>
  );
};

export default PhotoUpload;
