export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  badge?: string;
  iconName: string;
}

export interface CustomerAvatar {
  name: string;
  role: string;
  image: string;
}
