import {
  PanelLeftOpen,
  PanelLeftClose,
  Files,
  FileText,
  Music2,
  Video,
  Image,
  Search
} from 'lucide-react';
import { useEffect } from 'react';
import { useRef } from 'react';
import Default_API from "../../config/api"

const Sidebar = ({ sideBarProps }) => {
  const resizeRef = useRef(false);
  const sideBarRef = useRef(null);
  const {
    isCollapsed,
    setIsCollapsed,
    isMobileOpen,
    setIsMobileOpen,
    sideBarWidth,
    setSideBarWidth,
    activePanel,
    setActivePanel,
    setSearchRes,
    query,
    setQuery
  } = sideBarProps;

  useEffect(() => {
    if(!query.trim()){
      setSearchRes([]);
      return;
    }
    const timer = setTimeout(() => {     
      (async () => {
        const response = await fetch(`${Default_API}/api/files?search=${encodeURIComponent(query)}`);
        const data = await response.json();
        setSearchRes(data);
      })();
    },500);
    return () => clearTimeout(timer);
  },[query])

  const handleClick = () => {
    setIsCollapsed(prevState => !prevState);
  };

  const handleOnPointerDown = (e) => {
    resizeRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleOnPointerMove = (e) => {
    if (!resizeRef.current) return;

    const width =
      e.clientX - sideBarRef.current.getBoundingClientRect().left;

    setSideBarWidth(Math.min(420, Math.max(180, width)));
  };

  const handleOnPointerUp = () => {
    resizeRef.current = false;
  };

  const handlePointerCancel = () => {
    resizeRef.current = false;
  };

  const categories = [
    { name: 'All Files', icon: Files },
    { name: 'Documents', icon: FileText },
    { name: 'Audio', icon: Music2 },
    { name: 'Videos', icon: Video },
    { name: 'Images', icon: Image }
  ];

  return (
    <>
      <nav
        ref={sideBarRef}
        style={{ width: isCollapsed ? `${sideBarWidth}px` : '48px' }}
        className={`relative flex h-dvh min-h-0 shrink-0 flex-col border-r border-white/[0.07] bg-[#111116] px-2`}
      >
      {isCollapsed ? (
        <>
          <div className="flex items-center justify-between mb-9 px-2 py-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-900/30">
                    <Files size={20} />
                  </div>
                  <span className="text-xl font-bold tracking-tight text-white">
                    FileDrive
                  </span>
                </div>
                <button
                  onClick={handleClick}
                  className="rounded-lg p-2 text-gray-400 hover:bg-white/10 hover:text-white transition"
                >
                  <PanelLeftClose size={19} />
                </button>
          </div>
          <div className="mb-8">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#1b1b24] px-3 py-3 text-gray-500 transition focus-within:border-purple-500/50">
                  <Search size={17} />
                  <input
                    type="text"
                    placeholder="Search files..."
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                  />
                </div>
          </div>
          <div className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-500">
                Library
          </div>
          <ul className="flex flex-col gap-1">
                {categories.map((category, index) => {
                  const Icon = category.icon;
                  return (
                    <li key={category.name}>
                      <button
                        onClick={() => setActivePanel(category.name)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                          activePanel === category.name
                            ? 'bg-purple-500/15 text-purple-300 font-medium'
                            : 'text-gray-400 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                        {category.name}
                      </button>
                    </li>
                  );
                })}
          </ul>
          <div
            onPointerDown={handleOnPointerDown}
            onPointerMove={handleOnPointerMove}
            onPointerUp={handleOnPointerUp}
            onPointerCancel={handlePointerCancel}
            className="absolute right-0 top-0 z-10 h-full w-[5px] cursor-col-resize touch-none
            bg-transparent hover:bg-purple-500/70 transition-colors"
          />
        </>
      ) : (
            <div className="flex justify-center pt-4">
              <button
                onClick={handleClick}
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                <PanelLeftOpen size={21} />
              </button>
            </div>
          )}
      </nav>
    </>
  );
};

export default Sidebar;