'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Upload, ImageIcon } from 'lucide-react';
import { UploadSchema, type UploadFormData } from '@/lib/zod';
import { FileUploadField } from './FileUploadField';
import { InputField } from './InputField';
import { VoiceSelectorField } from './VoiceSelectorField';
import { LoadingOverlay } from './LoadingOverlay';

export function UploadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit } = useForm<UploadFormData>({
    resolver: zodResolver(UploadSchema),
    mode: 'onBlur',
    defaultValues: {
      title: '',
      author: '',
      voice: '',
    },
  });

  const onSubmit = async (data: UploadFormData) => {
    setIsSubmitting(true);
    try {
      // TODO: Replace with actual API call to upload the book
      console.log('Form submitted:', data);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      alert('Book uploaded successfully! (This is a demo)');
    } catch (error) {
      console.error('Error uploading book:', error);
      alert('Failed to upload book. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <LoadingOverlay isVisible={isSubmitting} />

      <div className="new-book-wrapper">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* PDF File Upload */}
          <FileUploadField
            control={control}
            name="pdfFile"
            label="PDF File"
            acceptTypes={['application/pdf']}
            icon={Upload}
            placeholder="Click to upload PDF"
            hint="PDF file (max 50MB)"
          />

          {/* Cover Image Upload */}
          <FileUploadField
            control={control}
            name="coverImage"
            label="Cover Image"
            acceptTypes={['image/jpeg', 'image/jpg', 'image/png', 'image/webp']}
            icon={ImageIcon}
            placeholder="Click to upload cover image"
            hint="Leave empty to auto-generate from PDF"
          />

          {/* Title Input */}
          <InputField
            control={control}
            name="title"
            label="Title"
            placeholder="ex: Rich Dad Poor Dad"
          />

          {/* Author Input */}
          <InputField
            control={control}
            name="author"
            label="Author Name"
            placeholder="ex: Robert Kiyosaki"
          />

          {/* Voice Selector */}
          <VoiceSelectorField
            control={control}
            name="voice"
            label="Choose Assistant Voice"
          />

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="form-btn disabled:opacity-75 disabled:cursor-not-allowed"
          >
            Begin Synthesis
          </button>
        </form>
      </div>
    </>
  );
}
