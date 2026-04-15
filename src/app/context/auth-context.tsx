"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  APP_CLIENT_KEY,
  DEFAULT_COOKIE_MAX_AGE,
  getBaseUrl,
} from "../../../utils/general";
import Cookies from "js-cookie";
import { hasAuthCookies } from "../../../utils/helper/cookies-sync";

type TLoginBody = {
  email: string;
  password: string;
};

type TAuthContext = {
  userId: string;
  login: (loginData: TLoginBody) => Promise<ILoginResponse>;
};

export interface ILoginResponse {
  accessToken: string;
  accessTokenExpirationUtc: string;
  accessTokenExpiresInSeconds: number;
  refreshToken: string;
  refreshTokenExpirationUtc: string;
  refreshTokenExpiresInSeconds: number;
  userId: string;
  userRole: string;
}

const AuthContext = createContext<TAuthContext | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const cookiesOption: {
    expires?: number;
    secure: boolean;
    sameSite: "lax" | "strict" | "none";
  } = {
    secure: true,
    sameSite: "strict",
    expires: DEFAULT_COOKIE_MAX_AGE,
  };
  const [userId, setUserId] = useState<string>("");
  const [accessToken, setAccessToken] = useState<string>(
    Cookies.get("accessToken") || "",
  );
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // useEffect(() => {
  //   if (!userId) {
  //     router.push("/login");
  //   }
  // }, [router]);

  useEffect(() => {
    const checkIsLogin = () => {
      setIsLoading(true);
      try {
        const loginUserId = Cookies.get("userId") || "";
        const accessTokern = Cookies.get("accessToken") || "";
        const userRole = localStorage;

        if (!userId) setUserId(loginUserId);
        if (!accessTokern) setAccessToken(accessToken);
        const isLogin = hasAuthCookies();
        if (!isLogin) {
          router.push("/login");
        }
        debugger;
      } catch (error) {
        console.error("Authentication check error", error);
      } finally {
        setIsLoading(false);
      }
    };
    checkIsLogin();
  }, [router]);

  const login = async (data: TLoginBody): Promise<ILoginResponse> => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("username", data.email);
      formData.append("password", data.password);
      formData.append("clientAppKey", APP_CLIENT_KEY ?? "");
      const res = await fetch(`${getBaseUrl()}/account/login`, {
        method: "POST",
        body: formData,
      });
      const response = await res.json();
      if (res.ok) {
        saveLoginInfo(response);
      } else {
        console.error("Api throw an error", response);
        throw response;
      }
      debugger;
      return response;
    } catch (error) {
      console.error("Failed to login", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const saveLoginInfo = (data: ILoginResponse) => {
    setUserId(data.userId);
    setUserRole(data.userRole);
    Cookies.set("userId", data.userId, cookiesOption);
    Cookies.set("accessToken", data.accessToken, cookiesOption);
    Cookies.set("refreshToken", data.refreshToken, {
      secure: true,
      sameSite: "strict",
      expires: data.refreshTokenExpiresInSeconds,
    });
    Cookies.set("expiringAt", data.accessTokenExpirationUtc, cookiesOption);
  };

  const authValues = useMemo(
    () => ({
      userId,
      login,
    }),
    [userId],
  );

  return (
    <AuthContext.Provider value={authValues}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("App Context is not available inside the system");
  }
  return context;
};
