// Định nghĩa cấu trúc Thể loại
export interface Category {
  _id: string;
  name: string;
  description?: string;
}

// // Định nghĩa cấu trúc Truyện (Khớp với Story Schema của bạn)
// export interface Story {
//   _id: string;
//   title: string;
//   description: string;
//   image: string;
//   author: string;
//   categoryId: string | Category; // Có thể là ID hoặc object đã populate
//   viewCount: number;
//   createdAt?: string;
//   updatedAt?: string;
// }

// // Định nghĩa cấu trúc Chương (Khớp với Chapter Schema của bạn)
// export interface Chapter {
//   _id: string;
//   storyId: string;
//   chapterNumber: number;
//   title: string;
//   audioUrl: string; // Đây là link file mp3/m4a...
//   createdAt?: string;
// }
// export interface Track {
//   id: number;
//   channelId: number;
//   title: string;
//   description?: string;
//   audioUrl: string;
//   uploadedAt: string;
//   status: string;
//   coverArtUrl?: string;
//   durationInSeconds: number;
//   categoryId: number;
//   originalStoryId?: number;
//   // Bạn có thể thêm Channel interface nếu cần hiển thị tên kênh
//   channel?: {
//     id: number;
//     name: string;
//   };
// }
export interface ApiResponse<T> {
  status: string;
  message: string;
  total: number;
  totalPages: number;
  currentPage: number;
  data: T; // T ở đây sẽ là mảng Track[] hoặc một Track đơn lẻ
  error: any;
}

export interface Channel{
  id: number;
  name: string;
}
export interface Track {
  id: number;
  title: string;
  description: string;
  audioUrl: string;
  uploadedAt: string;
  status: string;
  categoryName: string;
  channelName: string;
  originalStoryName: string;
  tagNames: string[];
  coverArtUrl?: string; // Dùng để hiển thị ảnh

}
export interface AudioPlayerProps {
  track: Track;
  onNext: () => void;
  onPrev: () => void;
}