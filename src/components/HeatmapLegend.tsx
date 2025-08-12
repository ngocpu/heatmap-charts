import React from "react";
import "./HeatmapLegend.less";

interface HeatmapLegendProps {
  min?: number;
  max?: number;
}

const HeatmapLegend: React.FC<HeatmapLegendProps> = ({ min = -5, max = 5 }) => {
  // Simple color steps mapping - từ down-6 đến up-6
  const colorSteps = [
    "--heatmap-down-6",
    "--heatmap-down-5",
    "--heatmap-down-4",
    "--heatmap-down-3",
    "--heatmap-down-2",
    "--heatmap-down-1",
    "--heatmap-neutral",
    "--heatmap-up-1",
    "--heatmap-up-2",
    "--heatmap-up-3",
    "--heatmap-up-4",
    "--heatmap-up-5",
    "--heatmap-up-6",
  ];

  // Generate labels từ min đến max
  const labels: string[] = [];
  for (let i = 0; i <= 12; i++) {
    const value = min + (max - min) * (i / 12);
    if (Math.abs(value) < 0.1) {
      labels.push("0%");
    } else if (value > 0) {
      labels.push(`+${value.toFixed(0)}%`);
    } else {
      labels.push(`${value.toFixed(0)}%`);
    }
  }

  // Helper function để get text color dựa trên value
  const getTextColor = (value: number): string => {
    // -3 đến -6 và 3-6: màu trắng
    if (Math.abs(value) >= 3) {
      return '#fff';
    }
    // -2 đến -0.5: màu của down-6 (#B71C1C)
    else if (value <= -0.5 && value > -3) {
      return '#B71C1C';
    }
    // 0.5 đến 2: màu của up-6 (#1B5E20)  
    else if (value >= 0.5 && value < 3) {
      return '#1B5E20';
    }
    // Neutral (-0.5 đến 0.5): màu đen
    else {
      return '#333';
    }
  };

  return (
    <div className="heatmap-legend">
      <div className="heatmap-legend-bar">
        {colorSteps.map((cssVar, index) => {
          const value = min + (max - min) * (index / 12);
          const label = labels[index];
          const textColor = getTextColor(value);
          
          return (
            <div
              key={index}
              className="heatmap-legend-segment"
              style={{
                backgroundColor: `var(${cssVar})`,
                color: textColor,
              }}
            >
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeatmapLegend;
