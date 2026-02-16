import { useMutation } from '@tanstack/react-query';
import { MortgageRequest, MortgageResponse, ValuationRequest, ValuationResponse } from './types';
import { ToolsService } from './api';

export const useValuation = () => {
    return useMutation<ValuationResponse, Error, ValuationRequest>({
        mutationFn: (data) => ToolsService.valuation(data),
    });
};


export const useMortgageCalculator = () => {
    return useMutation<MortgageResponse, Error, MortgageRequest>({
        mutationFn: (data) => ToolsService.calculateMortgage(data),
    });
};
