import { MenuItem, Select } from "@mui/material";
import React from "react";
import "./TreeMapNav.less";

interface TreeMapNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  data: {
    label: string;
    value: string;
  }[];
}

const TreeMapNav: React.FC<TreeMapNavProps> = ({ activeTab, setActiveTab, data }) => {
  const handleIndexChange = (value: string) => {
    setActiveTab(value);
  };

  return (
    <Select
      value={activeTab}
      onChange={(e) => handleIndexChange(e.target.value)}
      size="small"
      sx={{
        height: "100%",
        width: "250px",
        minWidth: "200px",
        fontSize: "14px", // Font size
        fontWeight: "500", // Font weight
        fontFamily: "inherit",
        backgroundColor: "var(--heatmap-neutral)",
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "& .MuiSelect-select": {
          padding: "8px 12px", // Padding cho select
          textAlign: "left", // Căn trái text
        },
      }}
      MenuProps={{
        PaperProps: {
          sx: {
            minWidth: "200px",
            maxWidth: "200px", // Giới hạn max width
            "& .MuiMenuItem-root": {
              padding: "8px 12px", // Padding cho menu item
              fontSize: "14px", // Font size
            },
            "& .MuiMenuItem-root.Mui-selected": {
              backgroundColor: "#f0f0f0",
              fontWeight: "500", // Làm đậm text khi selected
            },
            "& .MuiMenuItem-root.Mui-selected:hover": {
              backgroundColor: "#e8e8e8",
            },
          },
        },
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "left",
        },
        transformOrigin: {
          vertical: "top",
          horizontal: "left",
        },
      }}
    >
      {data.map((option) => (
        <MenuItem
          sx={{ fontSize: "14px", fontFamily: "inherit" }}
          key={option.value}
          value={option.value}
        >
          {option.label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default TreeMapNav;
