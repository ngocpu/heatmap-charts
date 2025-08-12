type RangeColor = {
  thresHold: string;
  color: string;
};
const performanceColorMapping: RangeColor[] = [
  {
    thresHold: "-5",
    color: "var(--heatmap-down-5)", // -5 đến -4
  },
  {
    thresHold: "-4",
    color: "var(--heatmap-down-4)", // -4 đến -3
  },
  {
    thresHold: "-3",
    color: "var(--heatmap-down-3)", // -3 đến -2
  },
  {
    thresHold: "-2",
    color: "var(--heatmap-down-2)", // -2 đến -1
  },
  {
    thresHold: "-1",
    color: "var(--heatmap-down-1)", // -1 đến 0
  },
  {
    thresHold: "0",
    color: "var(--heatmap-neutral)", // 0 đến 1
  },
  {
    thresHold: "1",
    color: "var(--heatmap-up-1)", // 1 đến 2
  },
  {
    thresHold: "2",
    color: "var(--heatmap-up-2)", // 2 đến 3
  },
  {
    thresHold: "3",
    color: "var(--heatmap-up-3)", // 3 đến 4
  },
  {
    thresHold: "4",
    color: "var(--heatmap-up-4)", // 4 đến 5
  },
  {
    thresHold: "5",
    color: "var(--heatmap-up-5)", // >= 5
  },
];
// Helper function to get computed CSS variable value
const getCSSVariableValue = (variableName: string): string => {
  if (typeof window !== 'undefined') {
    const value = getComputedStyle(document.documentElement).getPropertyValue(variableName);
    return value.trim() || getFallbackColor(variableName);
  }
  return getFallbackColor(variableName);
};

// Fallback colors when CSS variables are not available
const getFallbackColor = (variableName: string): string => {
  const fallbackMap: Record<string, string> = {
    '--heatmap-down-6': '#B71C1C',
    '--heatmap-down-5': '#D32F2F',
    '--heatmap-down-4': '#EF5350',
    '--heatmap-down-3': '#E57373',
    '--heatmap-down-2': '#EF9A9A',
    '--heatmap-down-1': '#FFCDD2',
    '--heatmap-neutral': '#E0E0E0',
    '--heatmap-up-1': '#C8E6C9',
    '--heatmap-up-2': '#A5D6A7',
    '--heatmap-up-3': '#81C784',
    '--heatmap-up-4': '#4CAF50',
    '--heatmap-up-5': '#388E3C',
  };
  return fallbackMap[variableName] || '#E0E0E0';
};

export const getPerformanceColor = (performance: number): string => {
  // Trường hợp đặc biệt: < -5 thì dùng heatmap-down-6
  if (performance < -5) {
    return getCSSVariableValue('--heatmap-down-6');
  }
  
  for (let i = performanceColorMapping.length - 1; i >= 0; i--) {
    const { thresHold, color } = performanceColorMapping[i];
    if (performance >= parseInt(thresHold)) {
      if (color.startsWith('var(')) {
        const variableName = color.slice(4, -1);
        return getCSSVariableValue(variableName);
      }
      return color;
    }
  }
  return "#E0E0E0";
};
