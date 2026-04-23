export interface InputProps {
  inputClassName?: string;
  type?: HTMLInputElement["type"];
  wrapperClassName?: string;
  [key: string]: unknown;
  placeholder?: string;
  value?: string;
  id: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface LabelProps {
  htmlFor?: string;
  labelClassName?: string;
  label?: string;
  [key: string]: unknown;
}

export type AuthType = "login" | "signup";

export interface Comment {
  userId: number;
  comment: string;
  commentId: number;
}

export interface Post {
  title: string;
  body: string;
  userId: number;
  comments: Comment[];
  postId: number;
}
