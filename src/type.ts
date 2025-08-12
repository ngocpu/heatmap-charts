export interface BasicQuoteResponse {
  si: {
    enName: string;
    jpName: string;
    zhName: string;
    cnName: string;
    quoteStatus: string;
    assetType: string;
    assetSubtype: string;
  };
  quote: {
    TRDTIM_1: string; // Timestamp
    "52WK_HIGH": string; // 52-week high
    TRNOVR_UNS: string; // Turnover
    NETCHNG_1: string; // Net change
    DSPLY_NAME: string; // Display name (Company name)
    TRDPRC_1: string; // Last traded price
    PCTCHNG: string; // Percent change
    CURRENCY: string; // Currency code
    EXDIVDATE: string; // Ex-dividend date
    YIELD: string; // Dividend yield
    ACVOL_1: string; // Accumulated volume
    OPEN_PRC: string; // Opening price
    DIVPAYDATE: string; // Dividend payment date
    HSTCLSDATE: string; // Historical close date
    DIVIDEND: string; // Dividend value
    TRADE_DATE: string; // Trade date
    "52WK_LOW": string; // 52-week low
    HST_CLOSE: string; // Historical close price
    HIGH_1: string; // Daily high
    LOW_1: string; // Daily low
  };
  ps: {
    exchangeId: string;
    exchangeCountryCode: string;
    shortExchangeName: string;
    currencyCode: string;
    EPS: number;
    epsCurrency: string;
    PE: number;
    PB: number;
    BPS: number;
    bpsCurrency: string;
  };
  priceReturn: {
    "1yDate": string;
    "1yPrice": number;
    marketCap: number; // Market Cap in millions
    marketCapInUSD: number;
    sharesOutstanding: number;
    "1wReturn": number;
    "1mReturn": number;
    "3mReturn": number;
    "6mReturn": number;
    "1yReturn": number;
    avgVol30: number;
    fwdDividendYield: number;
  };
}
export interface StockPrams {
  TRDPRC_1: string; // Last traded price
  PCTCHNG: string; // Percent change
  CURRENCY: string; // Currency code
  EXDIVDATE: string;
  ACVOL_1: string;
  marketCap: number; // Market Cap in millions
  marketCapInUSD: number;
  sharesOutstanding: number;
  "1wReturn": number;
  "1mReturn": number;
  "3mReturn": number;
  "6mReturn": number;
  "1yReturn": number;
  avgVol30: number; // Accumulated volume
}
