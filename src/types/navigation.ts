export type ProjectItem = {
  id: string;
  title: string;
  techStack: string;
  description: string;
  imageUrl: string;
};

// 1. Param List untuk Home Stack
export type HomeStackParamList = {
  HomeScreen: undefined;
  DetailScreen: { item: ProjectItem };
};

// 2. Param List untuk Bottom Tab
export type MainTabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
};

// 3. Param List untuk Root Stack (Auth vs MainApp)
export type RootStackParamList = {
  Login: undefined;
  MainApp: undefined;
};