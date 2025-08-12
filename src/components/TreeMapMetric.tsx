import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Divider,
} from "@mui/material";
import type { MetricTab } from "../pages/HeatMap";
import { heatmapColorOptions, relativeTileSizeOptions } from "../dummy";

interface TreeMapMetricProps {
  activeTab: MetricTab;
  setActiveTab: (tab: MetricTab) => void;
  open: boolean;
  onClose: () => void;
}

const TreeMapMetric: React.FC<TreeMapMetricProps> = ({
  activeTab,
  setActiveTab,
  open,
  onClose,
}) => {
  const [tempMetric, setTempMetric] = useState(activeTab);

  const handleSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSize = event.target.value;
    setTempMetric({
      ...tempMetric,
      size: newSize,
    });
  };

  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = event.target.value;
    setTempMetric({
      ...tempMetric,
      color: newColor,
    });
  };

  const handleSave = () => {
    setActiveTab(tempMetric);
    onClose();
  };

  const handleCancel = () => {
    setTempMetric(activeTab); // Reset to original
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "8px",
          padding: "8px",
        },
      }}
    >
      <DialogContent sx={{ padding: "20px" }}>
        {/* Relative Tile Size Section */}
        <FormControl component="fieldset" sx={{ width: "100%", mb: 3 }}>
          <FormLabel
            component="legend"
            sx={{
              fontSize: "14px",
              fontWeight: "500",
              color: "#333",
              mb: 2,
            }}
          >
            Relative Tile Size
          </FormLabel>
          <RadioGroup value={tempMetric.size} onChange={handleSizeChange}>
            {relativeTileSizeOptions.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                control={
                  <Radio
                    size="small"
                    sx={{
                      "& .MuiSvgIcon-root": {
                        fontSize: "20px",
                      },
                    }}
                  />
                }
                label={option.label}
                sx={{
                  "& .MuiFormControlLabel-label": {
                    fontSize: "14px",
                  },
                  margin: "4px 0",
                }}
              />
            ))}
          </RadioGroup>
        </FormControl>

        <Divider sx={{ my: 2 }} />

        {/* Heatmap Color Section */}
        <FormControl component="fieldset" sx={{ width: "100%" }}>
          <FormLabel
            component="legend"
            sx={{
              fontSize: "14px",
              fontWeight: "500",
              color: "#333",
              mb: 2,
            }}
          >
            Heatmap Color
          </FormLabel>
          <RadioGroup value={tempMetric.color} onChange={handleColorChange}>
            {heatmapColorOptions.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                control={
                  <Radio
                    size="small"
                    sx={{
                      "& .MuiSvgIcon-root": {
                        fontSize: "20px",
                      },
                    }}
                  />
                }
                label={option.label}
                sx={{
                  "& .MuiFormControlLabel-label": {
                    fontSize: "14px",
                  },
                  margin: "4px 0",
                }}
              />
            ))}
          </RadioGroup>
        </FormControl>
      </DialogContent>

      <DialogActions sx={{ padding: "16px 20px" }}>
        <Button
          onClick={handleCancel}
          variant="outlined"
          sx={{
            textTransform: "none",
            borderRadius: "6px",
            padding: "8px 20px",
            fontSize: "14px",
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          sx={{
            textTransform: "none",
            borderRadius: "6px",
            padding: "8px 20px",
            fontSize: "14px",
            backgroundColor: "#1976d2",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TreeMapMetric;
