import { useState } from "react";
import "./index.less";
import TreeMapNav from "../components/TreeMapNav";
import TreeMapMetric from "../components/TreeMapMetric";
import HeatmapLegend from "../components/HeatmapLegend";
import {
  heatmapColorOptions,
  indexOptions,
  relativeTileSizeOptions,
  sectorOptions,
  stockTreemapData,
} from "../dummy";
import TreeMapChart from "../components/TreeMapChart";

export type MetricTab = {
  size: string;
  color: string;
};

const HeatMap = () => {
  const [activeIndex, setActiveIndex] = useState<string>("DJIA");
  const [activeMetric, setActiveMetric] = useState<MetricTab>({
    size: "marketCap",
    color: "perf1M",
  });
  const [activeSector, setActiveSector] = useState<string>("noGroup");
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="heat-map-container">
      <div className="heat-map-header">
        <p>Heat map</p>
      </div>
      <div className="heat-map-navigate">
        <TreeMapNav
          activeTab={activeIndex}
          setActiveTab={setActiveIndex}
          data={indexOptions}
        />
        <button onClick={() => setDialogOpen(true)} className="heat-map-button">
          {`${
            relativeTileSizeOptions.find(
              (option) => option.value === activeMetric.size
            )?.label || activeMetric.size
          } : ${
            heatmapColorOptions.find(
              (option) => option.value === activeMetric.color
            )?.label || activeMetric.color
          }`}
        </button>
        <TreeMapMetric
          activeTab={activeMetric}
          setActiveTab={setActiveMetric}
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
        />
        <TreeMapNav
          activeTab={activeSector}
          setActiveTab={setActiveSector}
          data={sectorOptions}
        />
      </div>
      <div className="heat-map-body">
        <div className="heat-map-chart">
          <TreeMapChart
            data={
              stockTreemapData[activeIndex as keyof typeof stockTreemapData] ||
              []
            }
            metric={`${activeMetric.size}:${activeMetric.color}`}
            sector={activeSector}
          />
          <HeatmapLegend min={-5} max={5} />
        </div>
      </div>
    </div>
  );
};

export default HeatMap;
