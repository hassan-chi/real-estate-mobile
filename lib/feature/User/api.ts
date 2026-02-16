import {
  CompleteProfilePayload,
  LoginPayload,
  LoginResponse,
  User,
  VerifyPayload,
  VerifyResponse,
  UpdateProfilePayload,
} from '@/lib/feature/User/types/auth';
import axiosInstance from '@/lib/core/api/client';
import AlertMessage from '@/lib/shared/types/alert-message';

export class UserService {
  static async login(data: LoginPayload): Promise<LoginResponse> {
    const res = await axiosInstance.post(`/auth/login/`, data);
    return res.data;
  }
  static async verify(data: VerifyPayload): Promise<VerifyResponse> {
    const res = await axiosInstance.post(`/auth/login/verify/`, data);
    return res.data;
  }
  static async completeProfile(data: CompleteProfilePayload): Promise<AlertMessage> {
    const res = await axiosInstance.post(`/auth/profile/complete/`, data);
    return res.data;
  }
  static async me(): Promise<User> {
    const res = await axiosInstance.get(`/auth/me/`);
    return res.data;
  }
  static async updateProfile(data: UpdateProfilePayload): Promise<User> {
    const res = await axiosInstance.put(`/auth/profile/update/`, data);
    return res.data;
  }
  static async uploadAvatar(file: any): Promise<User> {
    const formData = new FormData();
    formData.append('file', {
      uri: file.uri,
      name: 'avatar.jpg',
      type: 'image/jpeg',
    } as any);

    const res = await axiosInstance.post(`/auth/profile/avatar/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      transformRequest: (data, headers) => {
        return formData; // this is critical for React Native FormData
      },
    });
    return res.data;
  }
}
