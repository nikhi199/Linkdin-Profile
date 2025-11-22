export enum ShirtStyle {
  WHITE_FORMAL = "White Formal Shirt",
  BLUE_OXFORD = "Light Blue Oxford Shirt",
  NAVY_SUIT = "Navy Blue Suit & Tie",
  CHARCOAL_BLAZER = "Charcoal Blazer & White Shirt"
}

export enum BackgroundStyle {
  OFFICE_BLUR = "Blurred Modern Office",
  CITY_BOKEH = "City Skyline Bokeh",
  STUDIO_GREY = "Professional Studio Grey",
  GRADIENT_BLUE = "Soft Blue Gradient"
}

export interface GenerationConfig {
  shirt: ShirtStyle;
  background: BackgroundStyle;
}

export interface GeneratedImageResult {
  imageUrl: string;
  timestamp: number;
}