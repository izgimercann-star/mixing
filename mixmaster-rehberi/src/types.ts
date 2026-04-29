export interface PluginInfo {
  name: string;
  brand: string;
  isFree: boolean;
  link?: string;
  description: string;
}

export interface AudioElement {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  longDesc: string;
  howToUse: string[];
  tips: string[];
  recommendations: PluginInfo[];
  youtubeId: string;
}
