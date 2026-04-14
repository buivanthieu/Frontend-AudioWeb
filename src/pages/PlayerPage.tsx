import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import type { ApiResponse, Track } from '../types';
import AudioPlayer from '../components/AudioPlayer';

const PlayerPage: React.FC = () => {
  const { trackId } = useParams();
  const [track, setTrack] = useState<Track | null>(null);
  const [relatedTracks, setRelatedTracks] = useState<Track[]>([]);

  useEffect(() => {
    const fetchTrackData = async () => {
      try {
        // Lấy thông tin track hiện tại
        const res = await axios.get<ApiResponse<Track>>(`https://localhost:7138/api/Tracks/id?id=${trackId}`);
        setTrack(res.data.data);

        // Lấy danh sách đề xuất (ví dụ lấy cùng Category)
        // const resRelated = await axios.get<ApiResponse<Track[]>>(`https://localhost:7138/api/tracks?categoryId=${res.data.data.categoryId}`);
        // setRelatedTracks(resRelated.data.data.filter(t => t.id !== res.data.data.id));
      } catch (err) {
        console.error("Lỗi:", err);
      }
    };
    fetchTrackData();
  }, [trackId]);

  if (!track) return <div className="p-10 text-center">Loading Track...</div>;

  return (
    <div className="flex flex-col lg:flex-row gap-6 px-4 mb-24 text-white">
      {/* TRÁI: Khu vực phát nhạc */}
      <div className="flex-1">
        <div className="relative aspect-video bg-gradient-to-b from-orange-900/20 to-black rounded-xl border border-white/10 flex items-center justify-center">
          <img 
            src={track.coverArtUrl || 'https://via.placeholder.com/300'} 
            className="w-64 h-64 object-cover shadow-[0_0_50px_rgba(249,115,22,0.3)] rounded-lg"
            alt={track.title}
          />
        </div>
        
        <div className="mt-6">
          <h1 className="text-3xl font-bold">{track.title}</h1>
          <p className="text-orange-500 font-medium text-lg">Kênh: {track.channelName || 'Unknown Channel'}</p>
          <div className="mt-4 p-4 bg-white/5 rounded-xl border border-white/5 italic text-gray-400">
            {track.description || "Không có mô tả cho bản thu này."}
          </div>
        </div>
      </div>

      {/* PHẢI: Danh sách đề xuất (Up Next) */}
      <div className="w-full lg:w-96">
        <h3 className="text-gray-400 font-bold mb-4 uppercase tracking-widest text-xs">Gợi ý cho bạn</h3>
        <div className="flex flex-col gap-3">
          {relatedTracks.map((t) => (
            <div 
              key={t.id}
              className="flex gap-3 p-2 hover:bg-white/5 rounded-lg cursor-pointer transition group"
              onClick={() => window.location.href = `/watch/${t.id}`}
            >
              <img src={t.coverArtUrl} className="w-24 h-16 object-cover rounded-md" />
              <div className="flex flex-col justify-center overflow-hidden">
                <p className="text-sm font-bold truncate group-hover:text-orange-500">{t.title}</p>
                {/* <p className="text-xs text-gray-500 uppercase mt-1">Duration: {t.durationInSeconds}s</p> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AUDIO PLAYER */}
      <AudioPlayer 
        track={track} 
        onNext={() => console.log("Next track logic")} 
        onPrev={() => console.log("Prev track logic")} 
      />
    </div>
  );
};

export default PlayerPage;