import { CloudUpload , X } from "lucide-react";
import {useRef,useState} from 'react';
import Default_API from "../../config/api"

const UploadModal = ({uploadProps}) => {

    const inputRef = useRef(null);
    const [selectedFiles,setSelectedFiles] = useState([]);

    const {setIsUploadView,setReload} = uploadProps;

    const handleInputChange = (e) => {
        setSelectedFiles(Array.from(e.target.files));
    }

    const handleClick = async () => {
        try {const formData = new FormData();

        selectedFiles.forEach((file) => formData.append('file',file));

        const response = await fetch(`${Default_API}/api/files/upload`,{
            method:"POST",
            body:formData
        });

        const data = await response.json();

        if(!response.ok){
            throw new Error(data.mesasge || 'upload failed');
        }

        console.log('upload successful: ',data);
        setIsUploadView(false);
        setReload(prev => !prev);
    }
        catch(err){
            console.error("Upload error: ",err);
        }
    }
    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-sm">
            <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#17171F] shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                            <CloudUpload size={21} />
                        </div>

                        <div>
                            <h2 className="text-base font-semibold text-white">
                            Upload files
                            </h2>
                            <p className="mt-0.5 text-xs text-gray-400">
                                Add files to your Vaultly workspace
                            </p>
                        </div>
                    </div>

                    <button
                        className="rounded-lg p-2 text-gray-400 transition-colors
                         hover:bg-white/[0.07] hover:text-white"
                         onClick={() => setIsUploadView(false)}
                    >
                        <X size={19} />
                    </button>
                </div>
                
                <div className="p-6">
                    <div onClick={() => inputRef.current.click()} className="group flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-[#1D1C27] px-6 py-8 text-center transition-all duration-200 hover:border-purple-500/60 hover:bg-purple-500/[0.04]">

                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-400 transition-transform duration-200 group-hover:scale-110">
                            <CloudUpload size={28} strokeWidth={1.7} />
                        </div>

                        <h3 className="text-sm font-semibold text-gray-200">
                        Drag and drop your files here
                        </h3>

                        <p className="mt-2 text-xs text-gray-500">
                        or <span className="font-medium text-purple-400">browse files</span> from your computer
                        </p>

                        <div className="mt-5 flex items-center gap-2 text-[11px] text-gray-500">
                            <span>Multiple files supported</span>
                            <span className="h-1 w-1 rounded-full bg-gray-600" />
                            <span>Maximum 10 files</span>
                        </div>
                    </div>
                    {
                    selectedFiles.length > 0 && 
                    <button onClick={handleClick} 
                    className="
                            mt-5 flex w-full items-center justify-center gap-2 rounded-xl
                            bg-purple-600 px-5 py-3 text-sm font-semibold text-white
                            shadow-lg shadow-purple-950/30 transition-all duration-200
                            hover:bg-purple-500 hover:shadow-purple-900/40
                            active:scale-[0.98]
                            ">
                        <CloudUpload size={18} />
                        Upload {selectedFiles.length} files
                    </button>
                    }
                    <input ref={inputRef} onChange={handleInputChange} type="file" multiple className="hidden"/>
                </div>
            </div>
        </div>
    );
}

export default UploadModal;