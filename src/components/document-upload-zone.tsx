import { useState, useCallback } from "react";
import { Upload, FileText, Image as ImageIcon, CheckCircle, Loader2 } from "lucide-react";

interface UploadedFile {
  name: string;
  type: string;
  size: number;
  preview?: string;
  status: "uploading" | "scanning" | "verified";
}

export function DocumentUploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, []);

  const processFile = (file: File) => {
    const reader = new FileReader();
    
    // Create preview for images
    if (file.type.startsWith("image/")) {
      reader.onload = (e) => {
        const newFile: UploadedFile = {
          name: file.name,
          type: file.type,
          size: file.size,
          preview: e.target?.result as string,
          status: "uploading"
        };
        setUploadedFile(newFile);
        
        // Simulate upload and scanning
        setTimeout(() => {
          setUploadedFile(prev => prev ? { ...prev, status: "scanning" } : null);
          setTimeout(() => {
            setUploadedFile(prev => prev ? { ...prev, status: "verified" } : null);
          }, 2500);
        }, 1000);
      };
      reader.readAsDataURL(file);
    } else {
      // For PDFs
      const newFile: UploadedFile = {
        name: file.name,
        type: file.type,
        size: file.size,
        status: "uploading"
      };
      setUploadedFile(newFile);
      
      setTimeout(() => {
        setUploadedFile(prev => prev ? { ...prev, status: "scanning" } : null);
        setTimeout(() => {
          setUploadedFile(prev => prev ? { ...prev, status: "verified" } : null);
        }, 2500);
      }, 1000);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div 
      className="relative rounded-3xl overflow-hidden"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(240,240,255,0.8))",
        boxShadow: "12px 12px 30px rgba(0,0,0,0.08), -12px -12px 30px rgba(255,255,255,0.95), inset 0 0 40px rgba(255,255,255,0.4)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.6)"
      }}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-blue-50/30 pointer-events-none"></div>
      
      <div className="relative p-6">
        {/* Header with 3D effect */}
        <div className="flex items-center gap-3 mb-6">
          <div 
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center transform transition-transform duration-300 hover:scale-110"
            style={{
              boxShadow: "0 8px 25px rgba(59, 130, 246, 0.4), inset 0 2px 4px rgba(255,255,255,0.3)",
            }}
          >
            <Upload className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-gray-900">AI Document Intelligence</h3>
            <p className="text-sm text-gray-600">KYC Verification - PAN Card or Salary Slip</p>
          </div>
        </div>

        {!uploadedFile ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative rounded-2xl p-8 border-2 border-dashed transition-all duration-300 cursor-pointer ${
              isDragging 
                ? "border-blue-500 bg-blue-50/50 scale-[1.02]" 
                : "border-gray-300 hover:border-blue-400 hover:bg-blue-50/30"
            }`}
            style={{
              background: isDragging 
                ? "linear-gradient(145deg, rgba(59, 130, 246, 0.05), rgba(147, 51, 234, 0.05))"
                : "linear-gradient(145deg, rgba(255,255,255,0.5), rgba(249,250,251,0.5))",
              boxShadow: isDragging 
                ? "inset 0 4px 20px rgba(59, 130, 246, 0.1)"
                : "inset 0 2px 10px rgba(0,0,0,0.02)",
            }}
          >
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="flex flex-col items-center text-center">
              <div 
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center mb-4 transform transition-all duration-300 hover:scale-110"
                style={{
                  boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2), inset 0 2px 6px rgba(255,255,255,0.8)",
                }}
              >
                <Upload className="w-10 h-10 text-blue-600" />
              </div>
              
              <p className="text-gray-700 mb-2">
                <span className="text-blue-600">Click to upload</span> or drag and drop
              </p>
              <p className="text-sm text-gray-500">
                PNG, JPG or PDF (Max 10MB)
              </p>
              
              <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <ImageIcon className="w-4 h-4" />
                  <span>PAN Card</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  <span>Salary Slip</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div 
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(249,250,251,0.9))",
              boxShadow: "8px 8px 20px rgba(0,0,0,0.06), -4px -4px 15px rgba(255,255,255,0.9)",
            }}
          >
            {/* Animated background for scanning */}
            {uploadedFile.status === "scanning" && (
              <div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-200/30 to-transparent animate-scan"
                style={{
                  animation: "scan 2s ease-in-out infinite",
                }}
              ></div>
            )}
            
            <div className="relative flex gap-4">
              {/* Preview */}
              <div 
                className="w-24 h-24 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, #f0f0f0, #ffffff)",
                  boxShadow: "4px 4px 12px rgba(0,0,0,0.08), -2px -2px 8px rgba(255,255,255,0.9)",
                }}
              >
                {uploadedFile.preview ? (
                  <img 
                    src={uploadedFile.preview} 
                    alt="Document preview" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FileText className="w-10 h-10 text-gray-400" />
                )}
              </div>

              {/* File Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">{uploadedFile.name}</p>
                    <p className="text-sm text-gray-500">{formatFileSize(uploadedFile.size)}</p>
                  </div>
                  
                  {uploadedFile.status === "verified" && (
                    <div 
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center"
                      style={{
                        boxShadow: "0 4px 15px rgba(34, 197, 94, 0.4)",
                      }}
                    >
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>

                {/* Status */}
                <div className="mt-3">
                  {uploadedFile.status === "uploading" && (
                    <div className="flex items-center gap-2 text-blue-600">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Uploading...</span>
                    </div>
                  )}
                  
                  {uploadedFile.status === "scanning" && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-purple-600">
                        <div className="relative w-4 h-4">
                          <div className="absolute inset-0 rounded-full bg-purple-600 animate-ping opacity-75"></div>
                          <div className="relative rounded-full h-4 w-4 bg-purple-600"></div>
                        </div>
                        <span className="text-sm">AI Scanning Document...</span>
                      </div>
                      <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-progress"
                          style={{
                            animation: "progress 2.5s ease-in-out",
                          }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  {uploadedFile.status === "verified" && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm">Verified Successfully</span>
                      </div>
                      <p className="text-xs text-gray-500">Document analyzed and validated by AI</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Replace button */}
            {uploadedFile.status === "verified" && (
              <button
                onClick={() => setUploadedFile(null)}
                className="mt-4 px-4 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors w-full"
                style={{
                  background: "linear-gradient(145deg, #ffffff, #f9fafb)",
                  boxShadow: "4px 4px 10px rgba(0,0,0,0.05), -2px -2px 8px rgba(255,255,255,0.9)",
                }}
              >
                Upload Different Document
              </button>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes scan {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        @keyframes progress {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
