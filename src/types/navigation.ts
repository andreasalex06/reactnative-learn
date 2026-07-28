export interface ProjectItem {
  id: string;
  title: string;
  techStack: string;
  description: string;
  imageUrl: string;
}

// Param list khusus Stack Navigator (Home -> Detail)
export type HomeStackParamList = {
  HomeScreen: undefined;
  DetailScreen: { item: ProjectItem };
};

// Param list khusus Bottom Tab
export type MainTabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
};