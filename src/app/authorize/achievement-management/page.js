import { redirect } from 'next/navigation';

export default function AchievementManagementRedirect() {
  redirect('/authorize/review-management');
}
