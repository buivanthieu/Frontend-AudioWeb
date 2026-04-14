import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Thêm dòng này
import type { Track, ApiResponse } from '../types';

// XÓA HOẶC SỬA LẠI: Không cần HomeProps nữa
const Home: React.FC = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Khởi tạo điều hướng

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await axios.get<ApiResponse<Track[]>>('https://localhost:7138/api/Tracks/get-all');
        if (response.data.status === "Success") {
          setTracks(response.data.data); 
        }
        console.log("Truyện mới nhất:", response.data);
      } catch (error) {
        console.error("Lỗi fetch truyện:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStories();
  }, []);

  if (loading) return <div className="p-10 text-center text-gray-500">Đang tải...</div>;

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-xl font-bold mb-6">TRUYỆN MỚI NHẤT</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        {tracks.map((track) => (
          <div 
            key={track.id} 
            className="cursor-pointer group"
            // THAY ĐỔI Ở ĐÂY: Click là nhảy sang trang Player luôn
            onClick={() => navigate(`/watch/${track.id}`)}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <img 
                src={track.coverArtUrl} 
                className="w-full h-full object-cover group-hover:scale-105 transition" 
              />
            </div>
            <h3 className="mt-2 text-sm font-semibold line-clamp-2">{track.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;