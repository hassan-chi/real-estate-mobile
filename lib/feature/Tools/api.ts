import axiosInstance from '@/lib/core/api/client';
import { ValuationRequest, ValuationResponse, MortgageRequest, MortgageResponse } from './types';

export class ToolsService {
    static async valuation(data: ValuationRequest): Promise<ValuationResponse> {
        const res = await axiosInstance.post('/tools/valuation', data);
        return res.data;
    }

    static async calculateMortgage(data: MortgageRequest): Promise<MortgageResponse> {
        const res = await axiosInstance.post('/tools/mortgage-calculator', data);
        return res.data;
    }
}
