

export interface ProjectType {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  metrics: {
    commits: number;
    stars: number;
    users: string;
  };
  image: string;
  githubUrl: string;
  liveUrl: string;
  category: 'Web' | 'Mobile' | 'AI' | 'Cloud';
}