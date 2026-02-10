
export interface Section {
  id: string;
  title: string;
  type: 'text' | 'verse' | 'prayer' | 'table' | 'list';
  content: any;
}

export interface Chapter {
  id: string;
  title: string;
  sections: Section[];
}

export interface Book {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  status: 'active' | 'coming_soon';
  chapters?: Chapter[];
}
