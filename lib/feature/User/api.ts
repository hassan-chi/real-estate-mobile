import {
  CompleteProfilePayload,
  LoginPayload,
  LoginResponse,
  User,
  VerifyPayload,
  VerifyResponse,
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
}
