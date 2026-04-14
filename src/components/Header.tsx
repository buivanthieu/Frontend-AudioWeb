import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Mic, User, Menu } from 'lucide-react';

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Sau này bạn có thể làm trang /search?q=...
      console.log("Tìm kiếm:", searchQuery);
    }
  };

  return (
    <header className="bg-[#0f0f0f] sticky top-0 z-[100] px-4 py-2 flex items-center justify-between">
      {/* Bên trái: Logo */}
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full">
          <Menu size={24} />
        </button>
        <Link to="/" className="flex items-center gap-1 group">
          <div className="bg-orange-600 p-1 rounded-lg group-hover:bg-orange-500 transition">
            <Mic size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter hidden md:block">
            AUDIO<span className="text-orange-500">WEB</span>
          </span>
        </Link>
      </div>

      {/* Ở giữa: Thanh tìm kiếm (YouTube Style) */}
      <form 
        onSubmit={handleSearch}
        className="flex-1 max-w-[600px] hidden sm:flex items-center ml-10"
      >
        <div className="flex w-full bg-[#121212] border border-white/10 rounded-full overflow-hidden focus-within:border-blue-500 transition">
          <input
            type="text"
            placeholder="Tìm kiếm truyện, tác giả..."
            className="w-full bg-transparent px-4 py-2 outline-none text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-white/10 px-5 border-l border-white/10 hover:bg-white/20">
            <Search size={18} />
          </button>
        </div>
      </form>

      {/* Bên phải: User */}
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-white/10 rounded-full md:hidden">
          <Search size={20} />
        </button>
        <button 
          onClick={() => navigate('/login')}
          className="flex items-center gap-2 border border-white/10 px-3 py-1.5 rounded-full hover:bg-blue-500/10 hover:border-blue-500 transition text-blue-400 text-sm font-medium"
        >
          <User size={18} />
          <span className="hidden md:inline">Đăng nhập</span>
        </button>
      </div>
    </header>
  );
};

export default Header;