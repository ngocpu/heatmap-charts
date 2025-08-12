import { useEffect, useState } from "react";
import { getStockData } from "../data/data";

const useStockData = (rics: string, fields?: string) => {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchStock = async () => {
      try {
        const response = await getStockData(rics, fields);
        setData(response.data);
      } catch (error) {
        console.error("Error fetching stock data:", error);
      }
    };
    fetchStock();
  }, [rics, fields]);
  return { data };
};
export default useStockData;
