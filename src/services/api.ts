import axios from 'axios';


export const baseURL = 'https://dev-api.ustozaibot.uz/api/v1';
export const baseURLV2 = 'https://dev-api.ustozaibot.uz/api/v2';

export const baseSocketUrl = 'https://api.ustozaibot.uz/ai-chat';
export const baseUserSocketUrl = 'https://api.ustozaibot.uz/user-chat';
export const baseWebinarSocketUrl = 'https://api.ustozaibot.uz/vebinar';
// export const baseURL = 'https://api.ustozaibot.uz/api/v1';
export const baseSiteUrl = 'https://fati.uz';
export const secorndSiteUrl = 'https://www.ustozai.uz';
export const baseMediaURL = 'https://upload.ustozai-app.uz';

// Axios instance
const apiRoot = axios.create({
  baseURL,
});

apiRoot.interceptors.request.use(
  (config: any) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error: any) => {
    return Promise.reject(error);
  }
);

apiRoot.interceptors.response.use(
  (response: any) => {
    return response;
  },
  async (error: any) => {
    if (!error.response) {
    //   toast.error('Internet aloqasi uzilgan yoki serverga ulanib bo‘lmayapti.', { id: '1' });
      return Promise.reject(error);
    }

    if (error.response.status === 401) {
      // toast.error("Iltimos, qayta kiring.", {
      //   id: "auth-error",
      // });
      // // Tokenni o‘chirib tashlash
      // if (typeof window !== "undefined") {
      //   localStorage.removeItem("accessToken");
      //   window.location.href = "/login"; // Client-side redirect
      // }
    }

    return Promise.reject(error);
  }
);



export const getMediaUrl = (path: string): string => {
  if (path && !path.startsWith('http')) {
    return `${baseMediaURL}/${path}`;
  }
  return path;
};

export default apiRoot;
