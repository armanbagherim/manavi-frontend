export interface UserCourse {
  id: number;
  title: string;
  sub_title: string;
  slug: string;
  image_url: string;
  price: number;
  final_price: number;
  has_access: boolean;
  is_favorite: boolean;
  progress_percentage: number;
  created_at: string;
}

export interface UserCoursesResponse {
  results: UserCourse[];
  count: number;
  next: string | null;
  previous: string | null;
}
