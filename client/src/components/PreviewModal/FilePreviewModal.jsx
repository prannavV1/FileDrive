import {X,Maximize2,Download,FileText} from 'lucide-react'

import Player from "../Player"
import PDFRenderer from './PDFRenderer'

const PreviewModal = ({fileSelection}) => {
    const {
    setSelectedFile,
    selectedFile,
    setSelectedVideo,
    selectedVideo,
    setIsVideo,
    isVideo,
    setFileUrl,
    fileUrl
    } = fileSelection;

    const handleClose = () => {
        setIsVideo(false);
        setFileUrl("");
        setSelectedVideo("");
        setSelectedFile(null);
    }
    return(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="flex h-[90vh] w-[95vw] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111116] shadow-2xl">
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/[0.07] px-6">
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-gray-200">
              {selectedFile?.title || "File Preview"}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {selectedFile?.mime_type || "Preview"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClose}
              className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex min-h-0 flex-1 items-start justify-center overflow-auto bg-[#0D0D12] p-3 sm:p-6">
          {isVideo && selectedVideo && (
            <div className="flex w-full max-w-6xl items-center justify-center">
              <Player selectedVideo={selectedVideo} />
            </div>
          )}
          {selectedFile?.mime_type.startsWith("image/") && fileUrl && (
            <div className="flex min-h-full w-full items-center justify-center">
              <img
                src={fileUrl}
                alt={selectedFile.title}
                className="h-auto w-auto max-h-[calc(90vh-160px)] max-w-full rounded-lg object-contain"
              />
            </div>
          )}
          {selectedFile?.mime_type === "application/pdf" && fileUrl && (
            <div className="flex w-full justify-center">
              <PDFRenderer fileUrl={fileUrl} />
            </div>
          )}
          {selectedFile?.mime_type.startsWith("audio/") && fileUrl && (
            <div className="flex min-h-full w-full items-center justify-center p-4 sm:p-8">
              <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#1B1925] to-[#111116] p-5 shadow-2xl sm:p-7">
                <div className="aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.4)]">
                  <img
                    src={`${fileUrl}?artwork=true`}
                    alt={selectedFile.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="w-full space-y-2 text-center">
                  <h2 className="truncate text-xl font-bold tracking-tight text-white">
                    {selectedFile.title}
                  </h2>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
                    Now playing
                  </p>
                </div>
                <div className="w-full rounded-2xl border border-white/[0.06] bg-[#0D0D12] p-3">
                  <audio
                    src={fileUrl}
                    controls
                    preload="metadata"
                    className="w-full accent-violet-500 [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    );
}

export default PreviewModal;