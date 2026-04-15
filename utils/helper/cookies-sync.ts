import Cookies from 'js-cookie'

export const hasAuthCookies = (): boolean => {
  const accessToken = Cookies.get('accessToken');
  const userId = Cookies.get('userId');

  return !!(accessToken && userId);
};
