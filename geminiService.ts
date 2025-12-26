import { AnalysisResult } from '../types';

/**
 * Đây là hàm "Cầu nối" 
 * Nó sẽ lấy dữ liệu từ màn hình web và gửi lên server Vercel để xử lý
 */
export const analyzeCV = async (fileData: string, mimeType: string, targetJob: string): Promise<AnalysisResult> => {
  // Gọi đến "nhân viên" xử lý ở Backend (file api/analyze.ts)
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fileData,
      mimeType,
      targetJob,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Lỗi hệ thống khi gọi AI');
  }

  // Trả kết quả về cho giao diện hiển thị
  return response.json();
};
