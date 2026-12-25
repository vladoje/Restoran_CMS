'use client';

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import toast from 'react-hot-toast';
import { addLogo } from '../../_lib/addLogo';

const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_LOGO_SIZE = 10 * 1024 * 1024;

export function useLogoUpload(initialLogoUrl?: string | null) {
  const [savedLogoUrl, setSavedLogoUrl] = useState<string | null>(initialLogoUrl?.trim() || null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const previewUrl = useMemo(
    () => (selectedFile ? URL.createObjectURL(selectedFile) : null),
    [selectedFile],
  );

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const openFilePicker = () => {
    if (!isUploading) fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!allowedTypes.includes(file.type)) {
      toast.error('Dozvoljeni formati su PNG, JPG i WebP.');
      return;
    }
    if (file.size > MAX_LOGO_SIZE) {
      toast.error('Slika ne smije biti veća od 10 MB.');
      return;
    }
    if (file.size <= 0) {
      toast.error('Odabrana datoteka je prazna.');
      return;
    }

    setSelectedFile(file);
  };

  const clearSelection = () => {
    if (!isUploading) setSelectedFile(null);
  };

  const handleUpload = async () => {
    if (!selectedFile || isUploading) return;

    setIsUploading(true);
    try {
      const uploadedLogo = await addLogo(selectedFile);
      setSavedLogoUrl(uploadedLogo.url);
      setSelectedFile(null);
      toast.success('Logo je uspješno sačuvan');
    } catch (error) {
      if (error instanceof Error && error.message) toast.error(error.message);
      else toast.error('Greška pri uploadu loga');
    } finally {
      setIsUploading(false);
    }
  };

  const hasSelection = Boolean(selectedFile);
  const displayUrl = previewUrl ?? savedLogoUrl;

  return {
    savedLogoUrl,
    selectedFile,
    isUploading,
    fileInputRef,
    hasSelection,
    displayUrl,
    openFilePicker,
    handleFileChange,
    clearSelection,
    handleUpload,
  };
}
