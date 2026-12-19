import { useEffect, useState } from 'react'
import { Upload } from 'lucide-react';
import Sidebar from './components/Sidebar';
import UploadModal from './components/UploadModal';
import CardGrid from './components/CardGrid';
import PreviewModal from './components/PreviewModal/FilePreviewModal';
import mime_types from '../utils/clientMime_types';
import Default_API from "../config/api";
import supMime_types from './supportedMime/supMimeTypes';

function App() {
  const [isCollapsed,setIsCollapsed] = useState(false);
  const [isMobileOpen,setIsMobileOpen] = useState(false);
  const [sideBarWidth,setSideBarWidth] = useState(240);
  const [activePanel,setActivePanel] = useState("All Files");
  const [isUploadView,setIsUploadView] = useState(false);
  const [response,setResponse] = useState([]);
  // const [searchRes,setSearchRes] = useState([])
  const [selectedFile,setSelectedFile] = useState(null);
  const [selectedVideo,setSelectedVideo] = useState("");
  const [fileUrl,setFileUrl] = useState("");
  const [query,setQuery] = useState("");
  const [isVideo,setIsVideo] = useState(false);
  const [reload,setReload] = useState(false);
  const [mimeType,setMimeType] = useState("");

  useEffect(() => {
    const deBouncer = setTimeout(() => {
      ( async () => {
        const request = await fetch(`${Default_API}/api/files?search=${query}&filter=${activePanel}`);
        const data = await request.json();
        setResponse(data);
      })();
    },500)
    return () => clearTimeout(deBouncer);
  },[reload,query,activePanel]);

  // const resarray = query.trim() ? searchRes : response;

  // const filterarray = activePanel === "All Files" ? resarray : fileFilter(resarray,activePanel);
  
  const sideBarprops = {
    isCollapsed,
    setIsCollapsed,
    isMobileOpen,
    setIsMobileOpen,
    sideBarWidth,
    setSideBarWidth,
    activePanel,
    setActivePanel,
    query,
    setQuery
  }

  const fileSelection = {
    selectedFile,
    selectedVideo,
    fileUrl,
    isVideo,
    setMimeType,
    setSelectedFile,
    setSelectedVideo,
    setIsVideo,
    setFileUrl,
    setReload
  }

  const uploadProps = {
    setIsUploadView,
    setReload
  }

    return (
      <>
        <div className='flex h-dvh w-full overflow-hidden bg-[#0D0D12]'>
          <Sidebar sideBarProps = {sideBarprops} />
          <div className='flex min-w-0 flex-1 flex-col' >
            <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.06] bg-[#111116] px-8">
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-white">
                  {activePanel}
                </h1>
                <p className="mt-1 text-xs text-gray-500">
                  Manage and organize your files
                </p>
              </div>

              <button
                onClick={() => setIsUploadView(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-purple-950/30 transition-all duration-200 hover:bg-purple-500 active:scale-95"
              >
                <Upload size={18} strokeWidth={2} />
                  Upload files
              </button>

            </header>
            <main className="min-w-0 flex-1 overflow-y-auto bg-[#0D0D12] p-8">
              <CardGrid Response={response} fileSelection={fileSelection}/>
            </main>
          </div>
        </div>
        <div>
          {isUploadView && (
            <UploadModal uploadProps = {uploadProps} />
          )}
        </div>
        <div>
          {selectedFile && supMime_types.includes(mimeType) && (<PreviewModal fileSelection={fileSelection} />)}
        </div>
      </>
    )
}

const fileFilter = (arr,category) => {

  if(category === "Documents"){
    return arr.filter((res) => mime_types.documents.includes(res.mime_type));
  }

  else if(category === "Audio"){
    return arr.filter(res => mime_types.audio.includes(res.mime_type));
  }

  else if(category === "Videos"){
    return arr.filter(res => mime_types.video.includes(res.mime_type));
  }

  else if(category === "Images"){
    return arr.filter(res => mime_types.image.includes(res.mime_type));
  }

}

export default App;