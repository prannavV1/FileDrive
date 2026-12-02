import { useState } from 'react';
import {Document,Page,pdfjs} from 'react-pdf';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const PDFRenderer = ({fileUrl}) => {
    const [numPages,setNumPages] = useState(null);
    const [scale,setScale] = useState(1);
    const [percent,setPercent] = useState(100)
  return (
    <div>
      <div className="sticky top-0 z-20 mx-auto mb-4 flex w-fit items-center gap-2
       rounded-xl border border-white/[0.08] bg-[#15151D]/95 px-3 py-2 shadow-lg 
       backdrop-blur-md">
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/[0.06] hover:text-white active:scale-95"
          title="Zoom out"
          onClick={
            () => {
              setScale(prev => {
                if(prev <= 0.5) return 0.5;
                return Math.round((prev-0.1) * 10) / 10;
              });
            }
          }
        >
          −
        </button>
        <span className="min-w-[64px] rounded-lg bg-white/[0.04] px-2 py-1.5 text-center text-sm font-medium text-gray-300">
          {`${Math.round(scale * 100)}%`}
        </span>
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-violet-500/10 hover:text-violet-400 active:scale-95"
          title="Zoom in"
          onClick={() => {
              setScale(prev => {
                if(prev >= 1.5) return 1.5;
                return Math.round((prev+0.1) * 10) / 10;
              });
          }}
        >
          +
        </button>
        <button
          className="ml-1 rounded-lg border border-white/[0.08] px-3 py-2 text-xs font-medium text-gray-400 transition hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-violet-300 active:scale-95"
          title="Reset zoom"
          onClick={() => {
            setScale(1);
          }}
        >
          Reset
        </button>
      </div>
      <Document
        file={fileUrl}
        onLoadSuccess={({numPages}) => setNumPages(numPages)}
        onLoadError={(error) => console.error("PDF Loading Failed...",error)}
        loading={<p className="text-gray-400">Loading PDF...</p>}
      >
        {
            Array.from(new Array(numPages),(_,index) => (
                <Page 
                    key={`Page_${index+1}`}
                    pageNumber={index+1}
                    className="mb-4"
                    width={850}
                    scale={scale}
                />
            ))
        }
      </Document>
    </div>
  )
}
export default PDFRenderer