import EChartsReact, { type EChartsOption } from "echarts-for-react";
import { getPerformanceColor } from "../colorMapping";

interface ChartDataItem {
  name: string;
  symbol: string;
  companyName: string;
  sector: string;
  subSector: string;
  lastPrice: number;
  perChg: number;
  netChg: number;
  volume: number;
  marketCap: number;
  performance: number;
  value: number;
  sizeMetric: string;
  performanceMetric: string;
  itemStyle: {
    color: string;
  };
}

interface TreeMapData {
  symbol: string;
  companyName: string;
  sector: string;
  subSector: string;
  marketCap: number;
  volume: number;
  turnover: number;
  perChg: number;
  netChg: number;
  lastPrice: number;
  perf1M: number;
  perf3M: number;
  perf6M: number;
  perf1Y: number;
  per: number;
  epsGrowth5Y: number;
  revGrowth5Y: number;
}

interface TreeMapChartProps {
  data: TreeMapData[];
  metric: string;
  sector: string; // "noGroup" | "sector"
}

const TreeMapChart = ({ data, metric, sector }: TreeMapChartProps) => {
  // Parse metric để lấy size và performance
  const [sizeMetric, performanceMetric] = metric.split(":");

  // Helper function để lấy giá trị từ metric key
  const getMetricValue = (item: TreeMapData, metricKey: string): number => {
    switch (metricKey) {
      // Heatmap Tile Size options
      case "marketCap":
        return item.marketCap;
      case "volume":
        return item.volume;
      case "turnover":
        return item.turnover;

      // Heatmap Color/Value Display options
      case "perChg":
        return item.perChg;
      case "netChg":
        return item.netChg;
      case "lastPrice":
        return item.lastPrice;
      case "perf1M":
        return item.perf1M;
      case "perf3M":
        return item.perf3M;
      case "perf6M":
        return item.perf6M;
      case "perf1Y":
        return item.perf1Y;
      case "per":
        return item.per;
      case "epsGrowth5Y":
        return item.epsGrowth5Y;
      case "revGrowth5Y":
        return item.revGrowth5Y;

      default:
        return 0;
    }
  };

  // Helper function để lấy đơn vị hiển thị
  const getMetricUnit = (metricKey: string): string => {
    switch (metricKey) {
      case "marketCap":
        return "B"; // USD for multiple markets, market currency for single market
      case "volume":
        return "";
      case "turnover":
        return "";
      case "perChg":
        return "%";
      case "netChg":
        return "";
      case "lastPrice":
        return "";
      case "perf1M":
      case "perf3M":
      case "perf6M":
      case "perf1Y":
      case "epsGrowth5Y":
      case "revGrowth5Y":
        return "%";
      case "per":
        return "x";
      default:
        return "";
    }
  };

  // Helper function để format giá trị hiển thị
  const formatValue = (value: number, metricKey: string): string => {
    const unit = getMetricUnit(metricKey);

    switch (metricKey) {
      case "marketCap":
        return `${value.toLocaleString()}${unit}`;
      case "volume":
      case "turnover":
        return value.toLocaleString();
      case "lastPrice":
        return value.toFixed(2);
      case "netChg":
        return `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
      case "perChg":
      case "perf1M":
      case "perf3M":
      case "perf6M":
      case "perf1Y":
      case "epsGrowth5Y":
      case "revGrowth5Y":
        return `${value > 0 ? "+" : ""}${value.toFixed(2)}${unit}`;
      case "per":
        return `${value.toFixed(1)}${unit}`;
      default:
        return value.toString();
    }
  };

  // Process data based on sector grouping
  const processedData = () => {
    if (sector === "groupBySector") {
      // Group by sector
      const sectorGroups: { [key: string]: ChartDataItem[] } = {};

      data.forEach((item) => {
        const sectorName = item.sector || "Others";
        if (!sectorGroups[sectorName]) {
          sectorGroups[sectorName] = [];
        }

        const sizeValue = getMetricValue(item, sizeMetric);
        const performanceValue = getMetricValue(item, performanceMetric);
        const color = getPerformanceColor(performanceValue);

        sectorGroups[sectorName].push({
          name: `${item.symbol}\n${item.companyName}\n${formatValue(
            performanceValue,
            performanceMetric
          )}`,
          value: sizeValue,
          performance: performanceValue,
          symbol: item.symbol,
          companyName: item.companyName,
          sector: item.sector,
          subSector: item.subSector,
          lastPrice: item.lastPrice,
          perChg: item.perChg,
          netChg: item.netChg,
          volume: item.volume,
          marketCap: item.marketCap,
          sizeMetric,
          performanceMetric,
          itemStyle: {
            color: color,
          },
        });
      });

      // Convert to ECharts treemap format với sector groups
      return Object.keys(sectorGroups).map((sectorName) => {
        const sectorItems = sectorGroups[sectorName];
        const totalValue = sectorItems.reduce(
          (sum, item) => sum + item.value,
          0
        );
        const avgPerformance =
          sectorItems.reduce((sum, item) => sum + item.performance, 0) /
          sectorItems.length;

        return {
          name: sectorName,
          value: totalValue,
          performance: avgPerformance,
          performanceMetric,
          itemStyle: {
            color: getPerformanceColor(avgPerformance),
            borderColor: "#fff",
            borderWidth: 2,
          },
          children: sectorItems,
        };
      });
    } else {
      // No grouping - flat structure
      return data.map((item) => {
        const sizeValue = getMetricValue(item, sizeMetric);
        const performanceValue = getMetricValue(item, performanceMetric);
        const color = getPerformanceColor(performanceValue);

        return {
          name: `${item.symbol}\n${item.companyName}\n${formatValue(
            performanceValue,
            performanceMetric
          )}`,
          value: sizeValue,
          performance: performanceValue,
          symbol: item.symbol,
          companyName: item.companyName,
          sector: item.sector,
          subSector: item.subSector,
          lastPrice: item.lastPrice,
          perChg: item.perChg,
          netChg: item.netChg,
          volume: item.volume,
          marketCap: item.marketCap,
          sizeMetric,
          performanceMetric,
          itemStyle: {
            color: color,
          },
        };
      });
    }
  };

  const chartData = processedData();
  // Helper function để lấy tên hiển thị của metric
  const getMetricDisplayName = (metricKey: string): string => {
    const metricMap: Record<string, string> = {
      marketCap: "Market Cap",
      volume: "Volume",
      turnover: "Turnover",
      perChg: "% Change",
      netChg: "Net Change",
      lastPrice: "Last Price",
      perf1M: "1M Performance",
      perf3M: "3M Performance",
      perf6M: "6M Performance",
      perf1Y: "1Y Performance",
      per: "P/E Ratio",
      epsGrowth5Y: "EPS Growth 5Y",
      revGrowth5Y: "Revenue Growth 5Y",
    };
    return metricMap[metricKey] || metricKey;
  };

  const option: EChartsOption = {
    tooltip: {
      trigger: "item",
      formatter: (params: { data: ChartDataItem }) => {
        const {
          symbol,
          companyName,
          sector,
          subSector,
          lastPrice,
          perChg,
          netChg,
          volume,
          marketCap,
          sizeMetric,
          performanceMetric,
          performance,
          value,
        } = params.data;

        // Standard tooltip fields as per spec:
        // Ticker, Company Name, Sector, Last Price, Net/Per Chg,
        // Time Stamp, Volume, Market Cap
        const currentTime = new Date().toLocaleString();

        return `
          <div style="padding: 8px; line-height: 1.4;">
            <div style="font-weight: bold; font-size: 14px; margin-bottom: 4px;">
              ${symbol} - ${companyName}
            </div>
            <div style="color: #666; margin-bottom: 8px;">
              ${sector} • ${subSector}
            </div>
            <div style="margin-bottom: 4px;">
              <strong>Last Price:</strong> $${lastPrice.toFixed(2)}
            </div>
            <div style="margin-bottom: 4px;">
              <strong>Net Change:</strong> <span style="color: ${
                netChg >= 0 ? "#22c55e" : "#ef4444"
              }">
                ${netChg > 0 ? "+" : ""}${netChg.toFixed(2)}
              </span>
            </div>
            <div style="margin-bottom: 4px;">
              <strong>% Change:</strong> <span style="color: ${
                perChg >= 0 ? "#22c55e" : "#ef4444"
              }">
                ${perChg > 0 ? "+" : ""}${perChg.toFixed(2)}%
              </span>
            </div>
            <div style="margin-bottom: 4px;">
              <strong>Volume:</strong> ${volume.toLocaleString()}
            </div>
            <div style="margin-bottom: 4px;">
              <strong>Market Cap:</strong> $${marketCap.toLocaleString()}B
            </div>
            <hr style="margin: 8px 0; border: none; border-top: 1px solid #eee;">
            <div style="margin-bottom: 4px;">
              <strong>Size (${getMetricDisplayName(
                sizeMetric
              )}):</strong> ${formatValue(value, sizeMetric)}
            </div>
            <div style="margin-bottom: 4px;">
              <strong>Performance (${getMetricDisplayName(
                performanceMetric
              )}):</strong> ${formatValue(performance, performanceMetric)}
            </div>
            <div style="font-size: 12px; color: #999; margin-top: 8px;">
              ${currentTime}
            </div>
          </div>
        `;
      },
    },
    series: [
      {
        type: "treemap",
        width: "100%",
        height: "100%",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        roam: true,
        nodeClick: "zoomToNode",
        data: chartData,
        breadcrumb: {
          show: false,
          // left: "center",
          // top: "bottom",
          // height: 22,
          // itemStyle: {
          //   color: "#666",
          //   borderColor: "#ccc",
          //   borderWidth: 1,
          //   shadowColor: "rgba(0,0,0,0.2)",
          //   shadowBlur: 3,
          // },
          // emphasis: {
          //   itemStyle: {
          //     color: "#333",
          //   },
          // },
        },
        label: {
          show: true,
          formatter: (params: {
            data: {
              symbol: string;
              performance: number;
              performanceMetric: string;
            };
          }) => {
            const { symbol, performance, performanceMetric } = params.data;
            return `${symbol}\n${formatValue(performance, performanceMetric)}`;
          },
          color: "#fff",
          fontSize: 12,
          fontWeight: "bold",
          overflow: "break",
        },
        upperLabel: {
          show: sector === "groupBySector",
          height: 20,
          formatter: (params: { data: { symbol: string } }) => {
            return params.data.symbol; // Hiển thị tên sector
          },
          color: "#333",
          fontSize: 14,
          fontWeight: "bold",
        },
        itemStyle: {
          borderColor: "#fff",
          borderWidth: 1,
          borderType: "solid",
        },
        emphasis: {
          itemStyle: {
            borderColor: "#000",
            borderWidth: 2,
          },
        },
        levels: [
          {
            itemStyle: {
              borderWidth: 0,
              gapWidth: 1,
            },
          },
        ],
      },
    ],
  };
  return (
    <div style={{ flex: 1, minHeight: 0 }}>
      <EChartsReact 
        option={option} 
        style={{ minHeight: 600, width: "100%" }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
};

export default TreeMapChart;
