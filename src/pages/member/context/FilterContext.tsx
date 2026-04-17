import React, { createContext, useContext, useState } from "react";

// 筛选参数接口
export interface FilterParams {
  userId?: string;
  phone?: string;
  isActive?: boolean;
  isOnline?: boolean;
  [key: string]: any;
}

export const defaultFilterParams: FilterParams = {
  id: undefined,
  phone: undefined,
  isActive: undefined,
  isOnline: undefined,
};

// Context接口
interface FilterContextType {
  filterParams: FilterParams;
  setFilterParams: (params: FilterParams) => void;
  resetFilters: () => void;
}

// 创建Context
const FilterContext = createContext<FilterContextType | undefined>(undefined);

// Context Provider组件
interface FilterProviderProps {
  children: React.ReactNode;
}

export const FilterProvider: React.FC<FilterProviderProps> = ({ children }) => {
  const [filterParams, setFilterParams] =
    useState<FilterParams>(defaultFilterParams);

  // 重置筛选条件
  const resetFilters = () => {
    setFilterParams(defaultFilterParams);
  };

  const value: FilterContextType = {
    filterParams,
    setFilterParams,
    resetFilters,
  };

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
};

// 自定义Hook用于使用Context
export const useFilter = (): FilterContextType => {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error("useFilter must be used within a FilterProvider");
  }
  return context;
};

export default FilterContext;
