import { File, CalendarDays, HardDrive , Image , FileText , Music2 , Video , Download , Trash2 , MoreVertical} from "lucide-react";
import { useState } from "react";
import Default_API from "../../config/api"
const FileCard = ({ data , fileSelection}) => {

    const [showMenu,setShowMenu] = useState(false);
    const Icon = getFileIcon(data.mime_type);
    const {setSelectedFile,setSelectedVideo,setIsVideo,setFileUrl,setReload,setMimeType} = fileSelection;

    const handleClick = () => {
        if(data.mime_type.startsWith("video/")){
          const videoUrl = `${Default_API}/api/files/videos/${data.id}/stream`;
          setIsVideo(true);
          setSelectedVideo(videoUrl);
          setSelectedFile(data);
          setMimeType(data.mime_type);
        }
        else{
          const fileUrl = `${Default_API}/api/files/${data.id}`;
          setIsVideo(false);
          setFileUrl(fileUrl);
          setSelectedFile(data);
          setMimeType(data.mime_type);
        }
    }

    const handleDownload = () => {
      window.location.href = `${Default_API}/api/files/${data.id}?download=true`;
      setShowMenu(prev => !prev);
    }

    const handleDelete = async() => {
      await fetch(`${Default_API}/api/files/delete/${data.id}`,{
        method:"DELETE"
      });
      setShowMenu(prev => !prev);
      setReload(prev => !prev);
    }
  return (
    
<div className="group w-full min-w-0 rounded-xl border border-white/[0.07] bg-[#15151D] p-4 sm:p-5 transition-all duration-200 hover:border-purple-500/30 hover:bg-[#1A1923]">
  <div className="relative flex min-w-0 items-start gap-3 sm:gap-4 pr-9">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 sm:h-12 sm:w-12">
      <Icon size={25} />
    </div>

    <div className="min-w-0 flex-1 pt-1">
      <h3
        onClick={handleClick}
        className="truncate cursor-pointer text-sm font-semibold text-gray-200 hover:underline active:underline"
      >
        {data.title}
      </h3>
    </div>

    <div className="absolute right-0 top-0">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setShowMenu(prev => !prev);
        }}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        <MoreVertical size={19} />
      </button>

      {showMenu && (
        <div className="absolute right-0 top-10 z-20 w-36 rounded-xl border border-white/10 bg-[#1C1B25] p-1 shadow-xl">
          <button 
          onClick={handleDownload}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-white/10 hover:text-white">
            <Download size={15} />
            Download
          </button>

          <button 
          onClick={handleDelete}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10">
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      )}
    </div>
  </div>

  <div className="my-5 border-t border-white/[0.06]" />

  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-xs text-gray-500">
    <div className="flex items-center gap-2">
      <CalendarDays size={14} />
      <span>{new Date(data.created_at).toLocaleDateString()}</span>
    </div>

    <div className="flex items-center gap-2">
      <HardDrive size={14} />
      <span>{(data.file_size / (1024 * 1024)).toFixed(2)} MB</span>
    </div>
  </div>
</div>
  );
};

const getFileIcon = (mimetype) => {
    if(mimetype.startsWith("image/")) return Image;
    if(mimetype.startsWith("audio/")) return Music2;
    if(mimetype.startsWith("video/")) return Video;
    if(mimetype.startsWith("pdf") || mimetype.startsWith("wordprocessingml") || mimetype.startsWith("spreadsheetml")) return FileText;

    return File;
}

export default FileCard;