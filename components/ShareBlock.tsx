'use client';
import { statusSummary } from '../utils/tiktokStatus';

const url = 'https://www.didtiktokgetbanned.com/';
const message = encodeURIComponent(`${statusSummary} ${url}`);

export default function ShareBlock() {
  return (
    <div className="mt-8 w-full flex flex-col items-center space-y-3">
      <p className="text-sm font-medium text-gray-700">Share this update</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href={`https://twitter.com/intent/tweet?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center px-4 py-2 rounded-full text-white bg-[#006FAE] hover:bg-[#005B91] transition"
        >
          Share on Twitter/X
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center px-4 py-2 rounded-full text-white bg-[#1467D2] hover:bg-[#1057B4] transition"
        >
          Share on Facebook
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center px-4 py-2 rounded-full text-white bg-[#0077B5] hover:bg-[#005f94] transition"
        >
          Share on LinkedIn
        </a>
        <a
          href={`https://www.threads.net/intent/post?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center px-4 py-2 rounded-full text-white bg-black hover:bg-gray-900 transition"
        >
          Share on Threads
        </a>
      </div>
    </div>
  );
}
