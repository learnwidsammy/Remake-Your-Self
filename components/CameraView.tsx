/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { XIcon } from './icons';
import Spinner from './Spinner';

interface CameraViewProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const enableStream = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.oncanplay = () => {
            setIsStreaming(true);
          }
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        setError("Could not access the camera. Please check your browser permissions.");
        setIsStreaming(false);
      }
    };

    enableStream();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext('2d');
      if (context) {
        // Flip the image horizontally for a mirror effect
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(blob => {
          if (blob) {
            const file = new File([blob], `capture-${Date.now()}.png`, { type: 'image/png' });
            onCapture(file);
          }
        }, 'image/png');
      }
    }
  }, [onCapture]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center animate-fade-in">
      <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: 'scaleX(-1)' }} />
      <canvas ref={canvasRef} className="hidden" />

      {!isStreaming && !error && (
         <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white">
            <Spinner />
            <p className="mt-4 font-serif">Starting camera...</p>
         </div>
      )}

      {error && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-6 rounded-lg text-white text-center">
            <p className="font-bold">Camera Error</p>
            <p className="mt-2">{error}</p>
            <button onClick={onClose} className="mt-4 px-4 py-2 bg-white text-black font-semibold rounded-md">Close</button>
        </div>
      )}

      <button onClick={onClose} className="absolute top-4 right-4 text-white bg-black/30 p-2 rounded-full hover:bg-black/50 transition-colors" aria-label="Close camera">
        <XIcon className="w-6 h-6" />
      </button>

      <div className="absolute bottom-8 flex items-center justify-center w-full">
        <button 
          onClick={handleCapture} 
          className="w-20 h-20 rounded-full bg-white border-4 border-black/20 ring-4 ring-white/30 active:scale-95 transition-transform disabled:opacity-50" 
          aria-label="Capture photo"
          disabled={!isStreaming || !!error}
        />
      </div>
    </div>
  );
};

export default CameraView;
